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
  UserPlus,
  LogIn,
  BadgeCheck,
} from 'lucide-react';
import { api } from '../api';

export default function AuthGate({ onLoginSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot' | 'reset'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Sign Up state
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');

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

  const switchMode = (nextMode) => {
    clearFeedback();
    setShowPassword(false);
    setMode(nextMode);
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

  const handleSignup = async (e) => {
    e.preventDefault();
    clearFeedback();
    if (password !== signupConfirmPassword) {
      setError('Password and confirmation do not match.');
      return;
    }
    setLoading(true);
    try {
      const data = await api.signup(username, signupEmail, fullName, password);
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

  const showTabs = mode === 'login' || mode === 'signup';

  return (
    <div className="auth-shell">
      <div className="auth-card fade-in-up">
        <div className="auth-avatar-ring">
          <img src="/images/nitin-profile.jpg" alt="Nitin Kumar M V" />
        </div>

        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <span className="accent-pill accent-cyan" style={{ marginBottom: '0.65rem' }}>
            <ShieldCheck size={14} />
            Secured Portfolio Access
          </span>
          <h1 className="rainbow-text" style={{ fontSize: '1.85rem', fontWeight: 800 }}>
            Nitin Kumar M V
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            {mode === 'login' && 'Sign in to unlock Nitin’s interactive portfolio'}
            {mode === 'signup' && 'Create a new account to explore the portfolio'}
            {mode === 'forgot' && 'Verify your account to reset your password'}
            {mode === 'reset' && 'Set a new password stored securely in SQLite'}
          </p>
        </div>

        {showTabs && (
          <div
            role="tablist"
            aria-label="Authentication mode"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.45rem',
              padding: '0.35rem',
              borderRadius: '14px',
              background: 'rgba(9, 13, 26, 0.72)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              marginBottom: '1.25rem',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => switchMode('login')}
              style={{
                border: 'none',
                borderRadius: '10px',
                padding: '0.62rem 0.9rem',
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 700,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                transition: 'all 0.2s ease',
                background:
                  mode === 'login'
                    ? 'linear-gradient(90deg, rgba(34, 211, 238, 0.24), rgba(167, 139, 250, 0.28))'
                    : 'transparent',
                color: mode === 'login' ? '#ffffff' : '#94a3b8',
                boxShadow: mode === 'login' ? 'inset 0 0 0 1px rgba(34, 211, 238, 0.45)' : 'none',
              }}
            >
              <LogIn size={16} />
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => switchMode('signup')}
              style={{
                border: 'none',
                borderRadius: '10px',
                padding: '0.62rem 0.9rem',
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 700,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                transition: 'all 0.2s ease',
                background:
                  mode === 'signup'
                    ? 'linear-gradient(90deg, rgba(232, 121, 249, 0.24), rgba(251, 191, 36, 0.24))'
                    : 'transparent',
                color: mode === 'signup' ? '#ffffff' : '#94a3b8',
                boxShadow: mode === 'signup' ? 'inset 0 0 0 1px rgba(232, 121, 249, 0.45)' : 'none',
              }}
            >
              <UserPlus size={16} />
              Sign Up
            </button>
          </div>
        )}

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
                onClick={() => switchMode('forgot')}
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

            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.86rem', color: '#94a3b8' }}>
              New here?{' '}
              <button
                type="button"
                onClick={() => switchMode('signup')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#e879f9',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Create an account
              </button>
            </p>
          </form>
        )}

        {mode === 'signup' && (
          <form onSubmit={handleSignup}>
            <div className="input-group">
              <label className="input-label" htmlFor="signup-fullname">
                Full Name
              </label>
              <div className="input-wrap">
                <BadgeCheck size={17} className="input-icon" />
                <input
                  id="signup-fullname"
                  type="text"
                  className="text-input with-icon"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="signup-username">
                Username
              </label>
              <div className="input-wrap">
                <User size={17} className="input-icon" />
                <input
                  id="signup-username"
                  type="text"
                  className="text-input with-icon"
                  placeholder="Choose a username (min 3 chars)"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="signup-email">
                Email Address
              </label>
              <div className="input-wrap">
                <Mail size={17} className="input-icon" />
                <input
                  id="signup-email"
                  type="email"
                  className="text-input with-icon"
                  placeholder="you@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="signup-password">
                Password
              </label>
              <div className="input-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  className="text-input with-icon with-action"
                  placeholder="Create password (min 4 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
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

            <div className="input-group">
              <label className="input-label" htmlFor="signup-confirm-password">
                Confirm Password
              </label>
              <div className="input-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="signup-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  className="text-input with-icon"
                  placeholder="Confirm password"
                  value={signupConfirmPassword}
                  onChange={(e) => setSignupConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary-gradient" disabled={loading}>
              <UserPlus size={18} />
              {loading ? 'Creating Account...' : 'Sign Up & Open Portfolio'}
            </button>

            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.86rem', color: '#94a3b8' }}>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => switchMode('login')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#22d3ee',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Sign In
              </button>
            </p>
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
                onClick={() => switchMode('login')}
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
                onClick={() => switchMode('login')}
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
