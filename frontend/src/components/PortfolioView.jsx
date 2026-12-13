import React, { useEffect, useState } from 'react';
import {
  GraduationCap,
  Code2,
  Wrench,
  Layers,
  ShieldCheck,
  Briefcase,
  FolderGit2,
  Award,
  Trophy,
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  ExternalLink,
  LogOut,
  Send,
  Database,
  Sparkles,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import { api } from '../api';

const SKILL_ICONS = {
  Code2,
  Wrench,
  Layers,
  ShieldCheck,
};

const COLOR_MAP = {
  cyan: 'accent-cyan',
  sky: 'accent-sky',
  violet: 'accent-violet',
  fuchsia: 'accent-fuchsia',
  rose: 'accent-rose',
  amber: 'accent-amber',
  emerald: 'accent-emerald',
  orange: 'accent-orange',
};

export default function PortfolioView({ user, portfolio, onLogout }) {
  const [projectFilter, setProjectFilter] = useState('All');
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submittingContact, setSubmittingContact] = useState(false);
  const [contactFeedback, setContactFeedback] = useState({ type: '', text: '' });

  const loadMessages = async () => {
    setLoadingMessages(true);
    try {
      const res = await api.getMessages();
      setMessages(res.messages || []);
    } catch {
      // Keep quiet on initial passive load if needed
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactFeedback({ type: '', text: '' });
    setSubmittingContact(true);
    try {
      const res = await api.sendMessage(contactForm);
      setContactFeedback({ type: 'success', text: res.message });
      setContactForm({ name: '', email: '', subject: '', message: '' });
      await loadMessages();
    } catch (err) {
      setContactFeedback({ type: 'error', text: err.message });
    } finally {
      setSubmittingContact(false);
    }
  };

  const { profile, education, skills, internships, projects, certifications, achievements } = portfolio;

  const projectCategories = ['All', ...new Set(projects.map((p) => p.category))];
  const filteredProjects =
    projectFilter === 'All' ? projects : projects.filter((p) => p.category === projectFilter);

  return (
    <div>
      {/* Sticky Colorful Navigation */}
      <header className="top-nav">
        <div className="nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                padding: '2px',
                background: 'linear-gradient(135deg, #22d3ee, #a78bfa, #f472b6)',
              }}
            >
              <img
                src={profile?.photo_url || '/images/nitin-profile.jpg'}
                alt="Nitin avatar"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '10px',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                }}
              />
            </div>
            <div>
              <div className="font-display rainbow-text" style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                NITIN KUMAR M V
              </div>
              <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                Signed in as <strong style={{ color: '#34d399' }}>{user?.username}</strong>
              </div>
            </div>
          </div>

          <nav className="nav-links" aria-label="Portfolio Sections">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#education">Education</a>
            <a className="nav-link" href="#skills">Skills</a>
            <a className="nav-link" href="#internships">Internships</a>
            <a className="nav-link" href="#projects">Projects</a>
            <a className="nav-link" href="#certifications">Certifications</a>
            <a className="nav-link" href="#achievements">Achievements</a>
            <a className="nav-link" href="#contact">Contact</a>
            <a className="nav-link" href="#messages">Messages</a>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="accent-pill accent-emerald" title="Connected to Express API + SQLite DB">
              <Database size={13} />
              API + DB Live
            </span>
            <button type="button" className="btn-ghost" onClick={onLogout}>
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="page-container">
        {/* HERO SECTION */}
        <section id="about" className="hero-card fade-in-up">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '1rem' }}>
              <span className="accent-pill accent-cyan">
                <Sparkles size={14} />
                Cybersecurity & VAPT
              </span>
              <span className="accent-pill accent-fuchsia">Full-Stack Developer</span>
              <span className="accent-pill accent-amber">AI / ML Security</span>
            </div>

            <h1
              className="rainbow-text"
              style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 3.35rem)',
                fontWeight: 800,
                lineHeight: 1.08,
                marginBottom: '0.65rem',
              }}
            >
              {profile.full_name}
            </h1>

            <p style={{ fontSize: '1.12rem', fontWeight: 600, color: '#e2e8f0', marginBottom: '0.85rem' }}>
              {profile.headline}
            </p>

            <p style={{ color: '#cbd5e1', fontSize: '0.97rem', marginBottom: '1.2rem' }}>{profile.bio}</p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                color: '#94a3b8',
                fontSize: '0.88rem',
                marginBottom: '1.25rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#38bdf8' }}>
                <Mail size={15} />
                {profile.email}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#fbbf24' }}>
                <Phone size={15} />
                {profile.phone || '6374790019'}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#34d399' }}>
                <MapPin size={15} />
                {profile.location}
              </span>
            </div>

            {/* Colorful Social & Platform Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              {profile.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className={`accent-pill ${COLOR_MAP[item.color] || 'accent-cyan'}`}
                  style={{ textDecoration: 'none' }}
                >
                  <span>{item.label}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>

            {/* Colorful Quick Stats */}
            <div className="hero-stats-grid">
              <div className="colorful-card accent-cyan" style={{ padding: '0.9rem 1rem' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent)' }}>7.65</div>
                <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>B.E CSE CGPA</div>
              </div>
              <div className="colorful-card accent-emerald" style={{ padding: '0.9rem 1rem' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent)' }}>Top 15%</div>
                <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>TryHackMe Rank</div>
              </div>
              <div className="colorful-card accent-rose" style={{ padding: '0.9rem 1rem' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent)' }}>2</div>
                <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>Tech Internships</div>
              </div>
              <div className="colorful-card accent-amber" style={{ padding: '0.9rem 1rem' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent)' }}>5+</div>
                <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>Certifications</div>
              </div>
            </div>
          </div>

          {/* Profile Picture */}
          <div>
            <div className="profile-frame">
              <img src={profile.photo_url || '/images/nitin-profile.jpg'} alt="Nitin Kumar M V portrait" />
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="section-block">
          <div className="section-header">
            <div className="section-title-wrap accent-cyan">
              <div className="section-icon-box">
                <GraduationCap size={22} />
              </div>
              <div>
                <h2 className="section-title rainbow-text">Education</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>Academic foundation & milestones</p>
              </div>
            </div>
          </div>

          <div className="grid-3">
            {education.map((edu) => (
              <article key={edu.id} className={`colorful-card ${COLOR_MAP[edu.accent_color] || 'accent-cyan'}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem', gap: '0.5rem' }}>
                  <span className="accent-pill">{edu.period}</span>
                  <span className="tag-chip" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                    {edu.score}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.35rem', color: '#ffffff' }}>
                  {edu.degree}
                </h3>
                <p style={{ color: '#cbd5e1', fontSize: '0.92rem' }}>{edu.institution}</p>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS SECTION */}
        <section id="skills" className="section-block">
          <div className="section-header">
            <div className="section-title-wrap accent-violet">
              <div className="section-icon-box">
                <Code2 size={22} />
              </div>
              <div>
                <h2 className="section-title rainbow-text">Technical Skills</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>Color-coded domains across security & development</p>
              </div>
            </div>
          </div>

          <div className="grid-2">
            {skills.map((group) => {
              const IconComp = SKILL_ICONS[group.icon_name] || Code2;
              return (
                <article key={group.id} className={`colorful-card ${COLOR_MAP[group.accent_color] || 'accent-violet'}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '11px',
                        display: 'grid',
                        placeItems: 'center',
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                        color: 'var(--accent)',
                      }}
                    >
                      <IconComp size={19} />
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
                      {group.category}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                    {group.items.map((skill) => (
                      <span key={skill} className="tag-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* INTERNSHIPS SECTION */}
        <section id="internships" className="section-block">
          <div className="section-header">
            <div className="section-title-wrap accent-rose">
              <div className="section-icon-box">
                <Briefcase size={22} />
              </div>
              <div>
                <h2 className="section-title rainbow-text">Internships</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>Hands-on industry experience in VAPT & software engineering</p>
              </div>
            </div>
          </div>

          <div className="grid-2">
            {internships.map((intern) => (
              <article key={intern.id} className={`colorful-card ${COLOR_MAP[intern.accent_color] || 'accent-rose'}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--accent)' }}>
                      {intern.company}
                    </div>
                    <h3 style={{ fontSize: '1.28rem', fontWeight: 800, color: '#ffffff' }}>{intern.role}</h3>
                  </div>
                  <span className="accent-pill">{intern.period}</span>
                </div>

                <ul style={{ paddingLeft: '1.15rem', color: '#cbd5e1', display: 'grid', gap: '0.45rem', fontSize: '0.92rem' }}>
                  {intern.highlights.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="section-block">
          <div className="section-header">
            <div className="section-title-wrap accent-emerald">
              <div className="section-icon-box">
                <FolderGit2 size={22} />
              </div>
              <div>
                <h2 className="section-title rainbow-text">Featured Projects</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>Real-time AI defense, computer vision, and institutional automation</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {projectCategories.map((cat) => {
                const active = projectFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className={active ? 'accent-pill accent-cyan' : 'btn-ghost'}
                    style={{ cursor: 'pointer' }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className={`colorful-card ${COLOR_MAP[project.accent_color] || 'accent-emerald'}`}
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
              >
                <div>
                  <span className="accent-pill" style={{ marginBottom: '0.75rem' }}>
                    {project.category}
                  </span>
                  <h3 style={{ fontSize: '1.14rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.75rem', lineHeight: 1.35 }}>
                    {project.title}
                  </h3>
                  <ul style={{ paddingLeft: '1.1rem', color: '#cbd5e1', display: 'grid', gap: '0.4rem', fontSize: '0.88rem' }}>
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '0.6rem', borderTop: '1px solid rgba(148, 163, 184, 0.16)' }}>
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag-chip" style={{ fontSize: '0.76rem' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="section-block">
          <div className="section-header">
            <div className="section-title-wrap accent-amber">
              <div className="section-icon-box">
                <Award size={22} />
              </div>
              <div>
                <h2 className="section-title rainbow-text">Certifications</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>Verified credentials across cloud, AI, and security</p>
              </div>
            </div>
          </div>

          <div className="grid-auto">
            {certifications.map((cert) => (
              <article key={cert.id} className={`colorful-card ${COLOR_MAP[cert.badge_color] || 'accent-amber'}`}>
                <span className="accent-pill" style={{ marginBottom: '0.7rem' }}>
                  {cert.issuer}
                </span>
                <h3 style={{ fontSize: '1.03rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.4 }}>
                  {cert.title}
                </h3>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}
        <section id="achievements" className="section-block">
          <div className="section-header">
            <div className="section-title-wrap accent-fuchsia">
              <div className="section-icon-box">
                <Trophy size={22} />
              </div>
              <div>
                <h2 className="section-title rainbow-text">Achievements</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>Hackathons, CTF platforms, and competitive coding</p>
              </div>
            </div>
          </div>

          <div className="grid-3">
            {achievements.map((ach) => (
              <article key={ach.id} className={`colorful-card ${COLOR_MAP[ach.accent_color] || 'accent-fuchsia'}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.65rem', color: 'var(--accent)' }}>
                  <Trophy size={19} />
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Milestone
                  </span>
                </div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.4rem' }}>
                  {ach.title}
                </h3>
                <p style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>{ach.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT DETAILS SECTION */}
        <section id="contact" className="section-block">
          <div className="section-header">
            <div className="section-title-wrap accent-sky">
              <div className="section-icon-box">
                <Phone size={22} />
              </div>
              <div>
                <h2 className="section-title rainbow-text">Contact Details</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>
                  Reach out directly by email or phone
                </p>
              </div>
            </div>
          </div>

          <div className="grid-3">
            <article className="colorful-card accent-rose">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem', color: 'var(--accent)' }}>
                <Mail size={20} />
                <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Email
                </span>
              </div>
              <a
                href={`mailto:${profile.email}`}
                style={{
                  color: '#ffffff',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  wordBreak: 'break-word',
                }}
              >
                {profile.email}
              </a>
            </article>

            <article className="colorful-card accent-emerald">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem', color: 'var(--accent)' }}>
                <Phone size={20} />
                <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Phone Number
                </span>
              </div>
              <a
                href={`tel:${profile.phone || '6374790019'}`}
                style={{
                  color: '#ffffff',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  letterSpacing: '0.03em',
                }}
              >
                {profile.phone || '6374790019'}
              </a>
            </article>

            <article className="colorful-card accent-sky">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem', color: 'var(--accent)' }}>
                <MapPin size={20} />
                <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Location
                </span>
              </div>
              <p style={{ color: '#ffffff', fontSize: '1.05rem', fontWeight: 700 }}>
                {profile.location}
              </p>
            </article>
          </div>
        </section>

        {/* SEPARATE MESSAGE BOARD SECTION */}
        <section id="messages" className="section-block">
          <div className="section-header">
            <div className="section-title-wrap accent-cyan">
              <div className="section-icon-box">
                <MessageSquare size={22} />
              </div>
              <div>
                <h2 className="section-title rainbow-text">Message Board</h2>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>
                  Send a message — saved via REST API into the SQLite database
                </p>
              </div>
            </div>
          </div>

          <div className="grid-2">
            <form className="colorful-card accent-cyan" onSubmit={handleContactSubmit}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent)' }}>
                Send a Message to Nitin
              </h3>

              {contactFeedback.text && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.7rem 0.9rem',
                    borderRadius: '11px',
                    marginBottom: '1rem',
                    background:
                      contactFeedback.type === 'success'
                        ? 'rgba(52, 211, 153, 0.14)'
                        : 'rgba(251, 113, 133, 0.14)',
                    border:
                      contactFeedback.type === 'success'
                        ? '1px solid rgba(52, 211, 153, 0.45)'
                        : '1px solid rgba(251, 113, 133, 0.45)',
                    color: contactFeedback.type === 'success' ? '#a7f3d0' : '#fecdd3',
                    fontSize: '0.86rem',
                  }}
                >
                  <CheckCircle2 size={16} />
                  <span>{contactFeedback.text}</span>
                </div>
              )}

              <div className="input-group">
                <label className="input-label" htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  className="text-input"
                  placeholder="Enter your name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  className="text-input"
                  placeholder="you@example.com"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  required
                />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  className="text-input"
                  placeholder="Internship / Collaboration / Feedback"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  required
                />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={3}
                  className="text-area"
                  placeholder="Write your message..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="btn-primary-gradient" disabled={submittingContact}>
                <Send size={17} />
                {submittingContact ? 'Saving to Database...' : 'Send Message'}
              </button>
            </form>

            <div className="colorful-card accent-violet">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
                  Saved Database Messages ({messages.length})
                </h3>
                <button type="button" className="btn-ghost" onClick={loadMessages} disabled={loadingMessages}>
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </div>

              {messages.length === 0 ? (
                <div
                  style={{
                    padding: '1.5rem',
                    borderRadius: '14px',
                    border: '1px dashed rgba(167, 139, 250, 0.35)',
                    color: '#94a3b8',
                    textAlign: 'center',
                    fontSize: '0.9rem',
                  }}
                >
                  No messages yet. Submit the form on the left to test the API + SQLite database write!
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '0.75rem', maxHeight: '360px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        padding: '0.9rem 1rem',
                        borderRadius: '14px',
                        background: 'rgba(9, 13, 26, 0.7)',
                        border: '1px solid rgba(167, 139, 250, 0.28)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <strong style={{ color: '#f8fafc', fontSize: '0.92rem' }}>{msg.subject}</strong>
                        <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>{msg.created_at}</span>
                      </div>
                      <div style={{ color: '#38bdf8', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                        {msg.sender_name} ({msg.sender_email})
                      </div>
                      <p style={{ color: '#cbd5e1', fontSize: '0.86rem' }}>{msg.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
