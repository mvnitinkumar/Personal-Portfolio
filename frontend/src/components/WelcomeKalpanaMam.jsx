/**
 * ISOLATED WELCOME MESSAGE FEATURE ("Hi Kalpana Mam")
 * --------------------------------------------------
 * Placed in its own standalone file so it can be cleanly removed later
 * without affecting the rest of the portfolio application.
 * To remove: delete this file and remove its import/usage in App.jsx.
 */
import React, { useState } from 'react';
import { Sparkles, X, HeartHandshake } from 'lucide-react';

export default function WelcomeKalpanaMam({ visible = true, onDismiss }) {
  const [closed, setClosed] = useState(false);

  if (!visible || closed) {
    return null;
  }

  const handleClose = () => {
    setClosed(true);
    if (typeof onDismiss === 'function') {
      onDismiss();
    }
  };

  return (
    <>
      <style>{`
        @keyframes kalpanaPopIn {
          0% {
            opacity: 0;
            transform: scale(0.9) translateY(-16px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes kalpanaShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .kalpana-welcome-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
          background: rgba(4, 7, 18, 0.72);
          backdrop-filter: blur(10px);
        }
        .kalpana-welcome-card {
          position: relative;
          width: 100%;
          max-width: 520px;
          border-radius: 28px;
          padding: 2.3rem 2rem 2rem;
          text-align: center;
          background:
            radial-gradient(circle at top left, rgba(34, 211, 238, 0.25), transparent 46%),
            radial-gradient(circle at bottom right, rgba(244, 114, 182, 0.25), transparent 46%),
            linear-gradient(155deg, rgba(15, 23, 42, 0.97), rgba(24, 33, 66, 0.96));
          border: 2px solid rgba(232, 121, 249, 0.55);
          box-shadow:
            0 25px 70px rgba(0, 0, 0, 0.75),
            0 0 45px rgba(34, 211, 238, 0.28),
            0 0 65px rgba(232, 121, 249, 0.24);
          animation: kalpanaPopIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .kalpana-welcome-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.42rem 0.95rem;
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #fbbf24;
          background: rgba(251, 191, 36, 0.15);
          border: 1px solid rgba(251, 191, 36, 0.45);
          margin-bottom: 1.15rem;
        }
        .kalpana-welcome-heading {
          font-family: 'Outfit', sans-serif;
          font-size: clamp(2rem, 5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 0.75rem;
          background: linear-gradient(90deg, #22d3ee, #a78bfa, #f472b6, #fbbf24, #34d399);
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: kalpanaShimmer 5s ease infinite;
        }
        .kalpana-welcome-sub {
          color: #cbd5e1;
          font-size: 0.98rem;
          margin-bottom: 1.65rem;
        }
        .kalpana-welcome-btn {
          border: none;
          border-radius: 14px;
          padding: 0.85rem 1.8rem;
          font-family: 'Outfit', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #070b17;
          background: linear-gradient(90deg, #22d3ee, #34d399, #fbbf24);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 10px 28px rgba(34, 211, 238, 0.35);
          transition: transform 0.2s ease;
        }
        .kalpana-welcome-btn:hover {
          transform: translateY(-2px);
        }
        .kalpana-close-icon {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(148, 163, 184, 0.25);
          background: rgba(15, 23, 42, 0.7);
          color: #cbd5e1;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
        .kalpana-close-icon:hover {
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.5);
        }
      `}</style>

      <div className="kalpana-welcome-backdrop" role="dialog" aria-modal="true" aria-label="Welcome greeting">
        <div className="kalpana-welcome-card">
          <button
            type="button"
            className="kalpana-close-icon"
            onClick={handleClose}
            aria-label="Close welcome message"
          >
            <X size={18} />
          </button>

          <div className="kalpana-welcome-badge">
            <Sparkles size={15} />
            Warm Welcome
          </div>

          <h2 className="kalpana-welcome-heading">Hi Kalpana Mam</h2>

          <p className="kalpana-welcome-sub">
            Welcome to Nitin Kumar M V&apos;s interactive portfolio. Thank you for visiting and reviewing my work!
          </p>

          <button type="button" className="kalpana-welcome-btn" onClick={handleClose}>
            <HeartHandshake size={18} />
            Explore Portfolio
          </button>
        </div>
      </div>
    </>
  );
}
