import React, { useState } from 'react';
import {
  ShieldCheck,
  User,
  Lock,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { api } from '../api';

export default function AuthGate({ onLoginSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'forgot' | 'reset'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Forgot / Reset state
  const [resetEmail, setResetEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [issuedCodeHint, setIssuedCodeHint] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const clearFeedback = () => {
    setError('');
    setSuccessMsg('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    clearFeedback();
    setLoading(true);
    try {
      const data = await api.login(username, password);
      onLoginSuccess(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    clearFeedback();
    setLoading(true);
    try {
      const data = await api.forgotPassword(username, resetEmail);
      setIssuedCodeHint(data.resetCode);
      setResetCode(data.resetCode);
      setSuccessMsg('Verification code generated in database. Enter your new password below.');
      setMode('reset');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    clearFeedback();
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }
    setLoading(true);
    try {
      const data = await api.resetPassword(username, resetCode, newPassword);
      setPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setIssuedCodeHint('');
      setMode('login');
      setSuccessMsg(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card fade-in-up">
        <div className="auth-avatar-ring">
          <img src="/images/nitin-profile.jpg" alt="Nitin Kumar M V" />
        </div>

        <div style={{ textAlign: 'center', marginBottom: '1.45rem' }}>
          <span className="accent-pill accent-cyan" style={{ marginBottom: '0.65rem' }}>
            <ShieldCheck size={14} />
            Secured Portfolio Access
          </span>
          <h1 className="rainbow-text" style={{ fontSize: '1.85rem', fontWeight: 800 }}>
            Nitin Kumar M V
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            {mode === 'login' && 'Sign in to unlock Nitin’s interactive portfolio'}
            {mode === 'forgot' && 'Verify your account to reset your password'}
            {mode === 'reset' && 'Set a new password stored securely in SQLite'}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              padding: '0.78rem 0.95rem',
              borderRadius: '12px',
              marginBottom: '1rem',
              background: 'rgba(251, 113, 133, 0.14)',
              border: '1px solid rgba(251, 113, 133, 0.45)',
              color: '#fecdd3',
              fontSize: '0.88rem',
            }}
          >
            <AlertCircle size={17} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              padding: '0.78rem 0.95rem',
              borderRadius: '12px',
              marginBottom: '1rem',
              background: 'rgba(52, 211, 153, 0.14)',
              border: '1px solid rgba(52, 211, 153, 0.45)',
              color: '#a7f3d0',
              fontSize: '0.88rem',
            }}
          >
            <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
            <span>{successMsg}</span>
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label className="input-label" htmlFor="login-username">
                Username
              </label>
              <div className="input-wrap">
                <User size={17} className="input-icon" />
                <input
                  id="login-username"
                  type="text"
                  className="text-input with-icon"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="login-password">
                Password
              </label>
              <div className="input-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="text-input with-icon with-action"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    background: 'transparent',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.15rem' }}>
              <button
                type="button"
                onClick={() => {
                  clearFeedback();
                  setMode('forgot');
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#38bdf8',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Forgot Password?
              </button>
            </div>

            <button type="submit" className="btn-primary-gradient" disabled={loading}>
              <Sparkles size={18} />
              {loading ? 'Authenticating...' : 'Sign In to Portfolio'}
            </button>
          </form>
        )}

        {mode === 'forgot' && (
          <form onSubmit={handleForgotSubmit}>
            <div className="input-group">
              <label className="input-label" htmlFor="forgot-username">
                Username
              </label>
              <div className="input-wrap">
                <User size={17} className="input-icon" />
                <input
                  id="forgot-username"
                  type="text"
                  className="text-input with-icon"
                  placeholder="e.g. Nitin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="forgot-email">
                Registered Email
              </label>
              <div className="input-wrap">
                <Mail size={17} className="input-icon" />
                <input
                  id="forgot-email"
                  type="email"
                  className="text-input with-icon"
                  placeholder="m.v.nitinkumar2005@gmail.com"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary-gradient" disabled={loading}>
              <KeyRound size={18} />
              {loading ? 'Verifying...' : 'Generate Reset Code'}
            </button>

            <div style={{ marginTop: '0.95rem', textAlign: 'center' }}>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  clearFeedback();
                  setMode('login');
                }}
              >
                <ArrowLeft size={15} />
                Back to Sign In
              </button>
            </div>
          </form>
        )}

        {mode === 'reset' && (
          <form onSubmit={handleResetSubmit}>
            {issuedCodeHint && (
              <div
                style={{
                  padding: '0.75rem 0.95rem',
                  borderRadius: '12px',
                  marginBottom: '1rem',
                  background: 'rgba(251, 191, 36, 0.14)',
                  border: '1px solid rgba(251, 191, 36, 0.42)',
                  color: '#fde68a',
                  fontSize: '0.84rem',
                }}
              >
                <strong>Verification Code:</strong>{' '}
                <span className="font-mono" style={{ fontSize: '0.95rem', fontWeight: 700 }}>
                  {issuedCodeHint}
                </span>{' '}
                (generated & stored in SQLite)
              </div>
            )}

            <div className="input-group">
              <label className="input-label" htmlFor="reset-code">
                6-Digit Verification Code
              </label>
              <div className="input-wrap">
                <KeyRound size={17} className="input-icon" />
                <input
                  id="reset-code"
                  type="text"
                  className="text-input with-icon font-mono"
                  placeholder="Enter 6-digit code"
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="reset-new-password">
                New Password
              </label>
              <div className="input-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="reset-new-password"
                  type="password"
                  className="text-input with-icon"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="reset-confirm-password">
                Confirm New Password
              </label>
              <div className="input-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="reset-confirm-password"
                  type="password"
                  className="text-input with-icon"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary-gradient" disabled={loading}>
              <CheckCircle2 size={18} />
              {loading ? 'Updating Password...' : 'Save New Password'}
            </button>

            <div style={{ marginTop: '0.95rem', textAlign: 'center' }}>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  clearFeedback();
                  setMode('login');
                }}
              >
                <ArrowLeft size={15} />
                Back to Sign In
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
