const path = require('node:path');
const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');
const { hashPassword } = require('./auth');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'database', 'portfolio.db');
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);

function initDatabase() {
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      email TEXT NOT NULL,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'owner',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS password_resets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      reset_code TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS portfolio_profile (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      headline TEXT NOT NULL,
      bio TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '6374790019',
      photo_url TEXT NOT NULL,
      location TEXT NOT NULL,
      socials_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS education (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      institution TEXT NOT NULL,
      degree TEXT NOT NULL,
      score TEXT NOT NULL,
      period TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      items_json TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      icon_name TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS internships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company TEXT NOT NULL,
      role TEXT NOT NULL,
      period TEXT NOT NULL,
      highlights_json TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      tech_stack_json TEXT NOT NULL,
      highlights_json TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS certifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      issuer TEXT NOT NULL,
      badge_color TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      detail TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_name TEXT NOT NULL,
      sender_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  ensureProfileMigrations();
  seedDefaultUser();
  seedPortfolioData();
}

function ensureProfileMigrations() {
  const columns = db.prepare('PRAGMA table_info(portfolio_profile)').all();
  const hasPhone = columns.some((col) => col.name === 'phone');
  if (!hasPhone) {
    db.exec("ALTER TABLE portfolio_profile ADD COLUMN phone TEXT NOT NULL DEFAULT '6374790019'");
  }
  db.prepare(
    "UPDATE portfolio_profile SET location = 'Chennai, Tamil Nadu, India' WHERE location LIKE '%Kattankulathur%'"
  ).run();
}

function seedDefaultUser() {
  const existing = db.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?)').get('Nitin');
  if (!existing) {
    db.prepare(
      `INSERT INTO users (username, password_hash, email, full_name, role)
       VALUES (?, ?, ?, ?, ?)`
    ).run('Nitin', hashPassword('Nitin'), 'm.v.nitinkumar2005@gmail.com', 'Nitin Kumar M V', 'owner');
  }
}

function seedPortfolioData() {
  const profileCount = db.prepare('SELECT COUNT(*) AS count FROM portfolio_profile').get().count;
  if (profileCount > 0) {
    return;
  }

  db.prepare(
    `INSERT INTO portfolio_profile (full_name, headline, bio, email, phone, photo_url, location, socials_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    'NITIN KUMAR M V',
    'B.E. Computer Science & Engineering • Cybersecurity & Full-Stack Developer',
    'Passionate Computer Science Engineering student at St. Joseph’s Institute Of Technology specializing in Cybersecurity (VAPT, Network Traffic Analysis, OWASP Top 10, MITRE ATT&CK), Machine Learning-driven threat detection, and Full-Stack Software Development with React, Spring Boot, Python, and SQL/NoSQL databases.',
    'm.v.nitinkumar2005@gmail.com',
    '6374790019',
    '/images/nitin-profile.jpg',
    'Chennai, Tamil Nadu, India',
    JSON.stringify([
      { label: 'Email', value: 'm.v.nitinkumar2005@gmail.com', href: 'mailto:m.v.nitinkumar2005@gmail.com', color: 'rose' },
      { label: 'LinkedIn', value: 'LinkedIn', href: 'https://www.linkedin.com', color: 'sky' },
      { label: 'GitHub', value: 'GitHub', href: 'https://github.com', color: 'violet' },
      { label: 'LeetCode', value: '50 Days Badge', href: 'https://leetcode.com', color: 'amber' },
      { label: 'TryHackMe', value: 'Top 15%', href: 'https://tryhackme.com', color: 'emerald' },
      { label: 'CodeChef', value: 'Bronze Badge', href: 'https://www.codechef.com', color: 'orange' },
    ])
  );

  const insertEdu = db.prepare(
    `INSERT INTO education (institution, degree, score, period, accent_color, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  insertEdu.run(
    "St. Joseph's Institute Of Technology",
    'B.E Computer Science And Engineering',
    '7.65 CGPA',
    '2023 – 2027',
    'cyan',
    1
  );
  insertEdu.run(
    'NSN Matriculation Hr. Sec. School',
    'XII – Computer Science',
    '71.67%',
    '2023',
    'violet',
    2
  );
  insertEdu.run(
    'NSN Matriculation Hr. Sec. School',
    'X – Computer Science',
    '100%',
    '2021',
    'emerald',
    3
  );

  const insertSkill = db.prepare(
    `INSERT INTO skills (category, items_json, accent_color, icon_name, sort_order)
     VALUES (?, ?, ?, ?, ?)`
  );
  insertSkill.run('Languages', JSON.stringify(['Python', 'C', 'Java', 'SQL']), 'amber', 'Code2', 1);
  insertSkill.run(
    'Tools',
    JSON.stringify(['Burp Suite', 'Wireshark', 'Linux', 'Metasploit']),
    'rose',
    'Wrench',
    2
  );
  insertSkill.run(
    'Development',
    JSON.stringify(['HTML', 'CSS', 'JavaScript', 'React', 'Springboot', 'MongoDB', 'Rest API', 'Git']),
    'cyan',
    'Layers',
    3
  );
  insertSkill.run(
    'Cybersecurity',
    JSON.stringify(['Fundamentals', 'OWASP Top 10', 'Incident Response', 'MITRE ATT&CK', 'Networking']),
    'violet',
    'ShieldCheck',
    4
  );

  const insertIntern = db.prepare(
    `INSERT INTO internships (company, role, period, highlights_json, accent_color, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  insertIntern.run(
    'SUPRAJA TECHNOLOGIES',
    'Cybersecurity Intern',
    'MAY 2025 – JUN 2025',
    JSON.stringify([
      'Gained hands-on experience in vulnerability assessment and penetration testing (VAPT).',
      'Performed scanning and exploitation using tools like Nessus, Metasploit, Burp Suite, and Zphisher.',
      'Identified and mitigated critical security vulnerabilities across multiple target systems.',
      'Developed encryption utilities and packet analyzers across 12+ practical security tasks.',
    ]),
    'rose',
    1
  );
  insertIntern.run(
    'MERLENSOFT',
    'Software Developer Intern',
    'JUL 2024 – AUG 2024',
    JSON.stringify([
      'Assisted in software development and testing tasks across multiple modules.',
      'Gained hands-on experience with real-world project workflows and development cycles.',
      'Collaborated with team members to debug issues and improve application performance.',
      'Contributed to code documentation and followed best practices in version control.',
    ]),
    'sky',
    2
  );

  const insertProject = db.prepare(
    `INSERT INTO projects (title, category, tech_stack_json, highlights_json, accent_color, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  insertProject.run(
    'AI-Based Framework For Real-Time Detection of DNS Tunneling Attacks Using ML and Network Traffic Analysis',
    'AI & Cybersecurity',
    JSON.stringify(['Python', 'Scapy', 'Random Forest ML', 'Shannon Entropy', 'CSV Logging']),
    JSON.stringify([
      'Developed an AI-based framework to detect DNS Tunneling attacks and identify malicious data exfiltration through DNS traffic.',
      'Implemented real-time DNS packet capturing and analysis using Python and Scapy to monitor suspicious network activities.',
      'Extracted 17 lexical, statistical, and behavioural features, including Shannon entropy, query length, and subdomain patterns.',
      'Integrated a Random Forest machine learning classifier to distinguish legitimate and malicious DNS traffic and generate real-time alerts with CSV logging.',
    ]),
    'emerald',
    1
  );
  insertProject.run(
    'Face Recognition Based Smart Attendance System',
    'Computer Vision & ML',
    JSON.stringify(['Python', 'OpenCV', 'Machine Learning', 'Structured Database']),
    JSON.stringify([
      'Developed an automated attendance system using face recognition to eliminate manual tracking.',
      'Implemented real-time facial detection and recognition using OpenCV and machine learning algorithms.',
      'Stored and managed attendance records efficiently using a structured database system.',
      'Improved accuracy and reduced proxy attendance through secure identity verification mechanisms.',
    ]),
    'cyan',
    2
  );
  insertProject.run(
    'Smart Timetable Scheduler',
    'Full-Stack & Algorithms',
    JSON.stringify(['Scheduling Algorithms', 'Conflict Detection', 'Dynamic UI']),
    JSON.stringify([
      'Developed an automated timetable generation system to optimize scheduling for institutions.',
      'Implemented conflict detection algorithms to avoid overlapping classes and resource allocation issues.',
      'Designed a user-friendly interface for managing schedules dynamically.',
      'Improved efficiency by reducing manual scheduling effort and ensuring optimal time utilization.',
    ]),
    'fuchsia',
    3
  );

  const insertCert = db.prepare(
    `INSERT INTO certifications (title, issuer, badge_color, sort_order)
     VALUES (?, ?, ?, ?)`
  );
  insertCert.run('Microsoft - SC 900 Certification', 'Microsoft', 'sky', 1);
  insertCert.run('Fortinet – NSE 1 & NSE 2 Certification', 'Fortinet', 'rose', 2);
  insertCert.run('Infosys Springboard – Introduction to Artificial Intelligence', 'Infosys Springboard', 'violet', 3);
  insertCert.run('NPTEL – Python for Data Science', 'NPTEL', 'amber', 4);
  insertCert.run('Oracle – Cloud Infrastructure Certified Foundations Associate', 'Oracle', 'orange', 5);

  const insertAch = db.prepare(
    `INSERT INTO achievements (title, detail, accent_color, sort_order)
     VALUES (?, ?, ?, ?)`
  );
  insertAch.run('TryHackMe – Top 15%', 'Ranked among the top 15% of cybersecurity practitioners on TryHackMe.', 'emerald', 1);
  insertAch.run('LeetCode – 50 Days Badge & CodeChef – Bronze Badge', 'Consistent problem-solving streak and competitive programming recognition.', 'amber', 2);
  insertAch.run('Finalist – StudAI Hackathon at SRM, Kattankulathur', 'Selected as a finalist building AI solutions at the SRM StudAI Hackathon.', 'fuchsia', 3);
}

initDatabase();

module.exports = {
  db,
  DB_PATH,
};
