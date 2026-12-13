import React, { useEffect, useState } from 'react';
import { api, getStoredToken, setStoredToken } from './api';
import AuthGate from './components/AuthGate';
import PortfolioView from './components/PortfolioView';
import WelcomeKalpanaMam from './components/WelcomeKalpanaMam';

export default function App() {
  const [user, setUser] = useState(null);
  const [portfolio, setPortfolio] = useState(null);
  const [booting, setBooting] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);

  const loadAuthenticatedPortfolio = async (justLoggedIn = false) => {
    const [meRes, portfolioRes] = await Promise.all([api.getMe(), api.getPortfolio()]);
    setUser(meRes.user);
    setPortfolio(portfolioRes);
    if (justLoggedIn) {
      setShowWelcome(true);
    }
  };

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setBooting(false);
      return;
    }

    loadAuthenticatedPortfolio(false)
      .catch(() => {
        setStoredToken(null);
        setUser(null);
        setPortfolio(null);
      })
      .finally(() => {
        setBooting(false);
      });
  }, []);

  const handleLoginSuccess = async (loginData) => {
    setStoredToken(loginData.token);
    await loadAuthenticatedPortfolio(true);
  };

  const handleLogout = () => {
    setStoredToken(null);
    setUser(null);
    setPortfolio(null);
    setShowWelcome(false);
  };

  if (booting) {
    return (
      <div className="auth-shell">
        <div className="colorful-card accent-cyan" style={{ textAlign: 'center', padding: '2rem 2.5rem' }}>
          <h2 className="rainbow-text" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
            Connecting to Portfolio API & SQLite Database...
          </h2>
        </div>
      </div>
    );
  }

  if (!user || !portfolio) {
    return <AuthGate onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      <WelcomeKalpanaMam visible={showWelcome} onDismiss={() => setShowWelcome(false)} />
      <PortfolioView user={user} portfolio={portfolio} onLogout={handleLogout} />
    </>
  );
}
