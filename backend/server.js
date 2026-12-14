const express = require('express');
const cors = require('cors');
const crypto = require('node:crypto');
const path = require('node:path');
const fs = require('node:fs');

const { db } = require('./db');
const { hashPassword, verifyPassword, createToken, requireAuth } = require('./auth');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static images if requested from backend directly
const publicImagesDir = path.join(__dirname, '..', 'frontend', 'public', 'images');
if (fs.existsSync(publicImagesDir)) {
  app.use('/images', express.static(publicImagesDir));
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'nitin-portfolio-api',
    database: 'sqlite-connected',
    timestamp: new Date().toISOString(),
  });
});

function buildAuthResponse(user, message) {
  const token = createToken({
    sub: user.id,
    username: user.username,
    email: user.email,
    fullName: user.full_name,
    role: user.role,
  });

  return {
    message,
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.full_name,
      role: user.role,
    },
  };
}

// Sign Up endpoint
app.post('/api/auth/signup', (req, res) => {
  const username = String(req.body?.username || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const fullName = String(req.body?.fullName || '').trim();
  const password = String(req.body?.password || '');

  if (!username || !email || !fullName || !password) {
    return res.status(400).json({ error: 'Full name, username, email, and password are required.' });
  }

  if (username.length < 3 || !/^[a-zA-Z0-9_.-]+$/.test(username)) {
    return res.status(400).json({
      error: 'Username must be at least 3 characters (letters, numbers, _, ., - only).',
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (password.length < 4) {
    return res.status(400).json({ error: 'Password must be at least 4 characters long.' });
  }

  const existing = db
    .prepare('SELECT id, username, email FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?)')
    .get(username, email);

  if (existing) {
    if (existing.username.toLowerCase() === username.toLowerCase()) {
      return res.status(409).json({ error: 'That username is already taken. Please choose another or sign in.' });
    }
    return res.status(409).json({ error: 'An account with that email already exists. Please sign in.' });
  }

  const passwordHash = hashPassword(password);
  const result = db
    .prepare(
      `INSERT INTO users (username, password_hash, email, full_name, role)
       VALUES (?, ?, ?, ?, 'visitor')`
    )
    .run(username, passwordHash, email, fullName);

  const createdUser = db
    .prepare('SELECT id, username, email, full_name, role FROM users WHERE id = ?')
    .get(result.lastInsertRowid);

  res.status(201).json(buildAuthResponse(createdUser, 'Account created successfully'));
});

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '');

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const user = db
    .prepare('SELECT id, username, password_hash, email, full_name, role FROM users WHERE LOWER(username) = LOWER(?)')
    .get(username);

  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  res.json(buildAuthResponse(user, 'Login successful'));
});

// Step 1 of Forgot Password: verify username + registered email and generate a reset code in SQLite
app.post('/api/auth/forgot-password', (req, res) => {
  const username = String(req.body?.username || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();

  if (!username || !email) {
    return res.status(400).json({ error: 'Both username and registered email are required.' });
  }

  const user = db
    .prepare('SELECT id, username, email FROM users WHERE LOWER(username) = LOWER(?)')
    .get(username);

  if (!user || user.email.toLowerCase() !== email) {
    return res.status(404).json({
      error: 'No matching account found for that username and registered email.',
    });
  }

  // Invalidate any previous unused reset codes for this user
  db.prepare('UPDATE password_resets SET used = 1 WHERE user_id = ? AND used = 0').run(user.id);

  const resetCode = String(crypto.randomInt(100000, 999999));
  const expiresAt = Math.floor(Date.now() / 1000) + 10 * 60; // 10 minutes

  db.prepare(
    'INSERT INTO password_resets (user_id, reset_code, expires_at, used) VALUES (?, ?, ?, 0)'
  ).run(user.id, resetCode, expiresAt);

  res.json({
    message: 'Reset verification code generated and stored in database.',
    username: user.username,
    resetCode,
    expiresInSeconds: 600,
  });
});

// Step 2 of Forgot Password: verify reset code and update password hash in SQLite
app.post('/api/auth/reset-password', (req, res) => {
  const username = String(req.body?.username || '').trim();
  const resetCode = String(req.body?.resetCode || '').trim();
  const newPassword = String(req.body?.newPassword || '');

  if (!username || !resetCode || !newPassword) {
    return res.status(400).json({ error: 'Username, reset code, and new password are required.' });
  }

  if (newPassword.length < 4) {
    return res.status(400).json({ error: 'New password must be at least 4 characters long.' });
  }

  const user = db
    .prepare('SELECT id, username FROM users WHERE LOWER(username) = LOWER(?)')
    .get(username);

  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  const now = Math.floor(Date.now() / 1000);
  const resetRecord = db
    .prepare(
      `SELECT id, reset_code, expires_at
       FROM password_resets
       WHERE user_id = ? AND reset_code = ? AND used = 0
       ORDER BY id DESC LIMIT 1`
    )
    .get(user.id, resetCode);

  if (!resetRecord) {
    return res.status(400).json({ error: 'Invalid or already used reset code.' });
  }

  if (resetRecord.expires_at < now) {
    return res.status(400).json({ error: 'Reset code has expired. Please request a new one.' });
  }

  const newHash = hashPassword(newPassword);
  db.prepare("UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?").run(
    newHash,
    user.id
  );
  db.prepare('UPDATE password_resets SET used = 1 WHERE id = ?').run(resetRecord.id);

  res.json({
    message: 'Password updated successfully in database. You can now sign in with your new password.',
  });
});

// Current authenticated user
app.get('/api/auth/me', requireAuth, (req, res) => {
  const user = db
    .prepare('SELECT id, username, email, full_name, role, updated_at FROM users WHERE id = ?')
    .get(req.user.sub);

  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  res.json({ user });
});

// Full portfolio data from SQLite (protected)
app.get('/api/portfolio', requireAuth, (_req, res) => {
  const profileRow = db.prepare('SELECT * FROM portfolio_profile LIMIT 1').get();
  const educationRows = db.prepare('SELECT * FROM education ORDER BY sort_order ASC').all();
  const skillRows = db.prepare('SELECT * FROM skills ORDER BY sort_order ASC').all();
  const internshipRows = db.prepare('SELECT * FROM internships ORDER BY sort_order ASC').all();
  const projectRows = db.prepare('SELECT * FROM projects ORDER BY sort_order ASC').all();
  const certificationRows = db.prepare('SELECT * FROM certifications ORDER BY sort_order ASC').all();
  const achievementRows = db.prepare('SELECT * FROM achievements ORDER BY sort_order ASC').all();

  res.json({
    profile: profileRow
      ? {
          ...profileRow,
          socials: JSON.parse(profileRow.socials_json),
        }
      : null,
    education: educationRows,
    skills: skillRows.map((row) => ({
      ...row,
      items: JSON.parse(row.items_json),
    })),
    internships: internshipRows.map((row) => ({
      ...row,
      highlights: JSON.parse(row.highlights_json),
    })),
    projects: projectRows.map((row) => ({
      ...row,
      techStack: JSON.parse(row.tech_stack_json),
      highlights: JSON.parse(row.highlights_json),
    })),
    certifications: certificationRows,
    achievements: achievementRows,
  });
});

// Contact messages stored in SQLite (protected)
app.get('/api/contact', requireAuth, (_req, res) => {
  const messages = db
    .prepare('SELECT id, sender_name, sender_email, subject, message, created_at FROM contact_messages ORDER BY id DESC LIMIT 25')
    .all();
  res.json({ messages });
});

app.post('/api/contact', requireAuth, (req, res) => {
  const senderName = String(req.body?.name || '').trim();
  const senderEmail = String(req.body?.email || '').trim();
  const subject = String(req.body?.subject || '').trim();
  const message = String(req.body?.message || '').trim();

  if (!senderName || !senderEmail || !subject || !message) {
    return res.status(400).json({ error: 'All contact fields (name, email, subject, message) are required.' });
  }

  const result = db
    .prepare(
      'INSERT INTO contact_messages (sender_name, sender_email, subject, message) VALUES (?, ?, ?, ?)'
    )
    .run(senderName, senderEmail, subject, message);

  const saved = db
    .prepare('SELECT id, sender_name, sender_email, subject, message, created_at FROM contact_messages WHERE id = ?')
    .get(result.lastInsertRowid);

  res.status(201).json({
    message: 'Your message has been saved to the database.',
    entry: saved,
  });
});

// Serve built React frontend when available
const distDir = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
      return next();
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Nitin Portfolio API & Server running on http://localhost:${PORT}`);
});
