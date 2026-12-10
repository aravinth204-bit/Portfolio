const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.558 4.126 1.535 5.86L.057 23.617a.5.5 0 0 0 .609.61l5.805-1.464A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.6a9.545 9.545 0 0 1-4.861-1.328l-.349-.207-3.617.913.944-3.558-.228-.367A9.554 9.554 0 0 1 2.4 12c0-5.293 4.307-9.6 9.6-9.6 5.293 0 9.6 4.307 9.6 9.6 0 5.293-4.307 9.6-9.6 9.6z" />
  </svg>
);

const quickLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aravinth-frontend-devloper', icon: <LinkedInIcon /> },
  { label: 'GitHub', href: 'https://github.com/aravinth204-bit', icon: <GitHubIcon /> },
  { label: 'WhatsApp', href: 'https://wa.me/918778017989', icon: <WhatsAppIcon /> },
];

export default function Footer() {
  const scrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });

  return (
    <footer className="site-footer wave-footer">
      <div className="wave-footer-bg" aria-hidden="true">
        <div className="wave-footer-track">
          {[0, 1].map((copy) => (
            <svg
              key={copy}
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0,160 C240,90 480,230 720,160 C960,90 1200,230 1440,160 L1440,320 L0,320 Z"
                fill="rgba(255, 72, 41, 0.06)"
              />
              <path
                d="M0,200 C240,260 480,120 720,200 C960,280 1200,120 1440,200 L1440,320 L0,320 Z"
                fill="rgba(255, 72, 41, 0.11)"
              />
            </svg>
          ))}
        </div>
      </div>

      <div className="container wave-footer-inner">
        <div className="wave-footer-grid">
          <div className="footer-motion">
            <p className="wave-footer-brand">
              Aravinth<span>.</span>
            </p>
            <p className="wave-footer-tagline">
              Freelance Frontend Developer crafting fast, motion-rich web experiences with React.
            </p>
          </div>

          <div className="footer-motion">
            <h3 className="wave-footer-subheading">Quick Links</h3>
            <nav className="wave-footer-links" aria-label="Footer navigation">
              {quickLinks.map((link) => (
                <a key={link.label} href={link.href} className="wave-footer-link">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-motion">
            <h3 className="wave-footer-subheading">Contact</h3>
            <address className="wave-footer-address">
              <p>Aravinth S</p>
              <p>Tamil Nadu, India</p>
              <p>Phone: +91 87780 17989</p>
              <p>Freelance Frontend Developer</p>
            </address>
          </div>

          <div className="footer-motion">
            <h3 className="wave-footer-subheading">Follow</h3>
            <div className="wave-footer-socials">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="wave-footer-social-btn"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <button type="button" onClick={scrollToTop} className="wave-footer-top-btn" data-magnetic>
              ↑ Back to Top
            </button>
          </div>
        </div>

        <div className="wave-footer-bottom footer-motion">
          <p>© 2026 Aravinth S. All rights reserved.</p>
        </div>
      </div>

      <style>{`
        .wave-footer {
          position: relative;
          overflow: hidden;
          border-top: 1px solid var(--border);
          background: linear-gradient(180deg, var(--bg) 0%, rgba(255, 72, 41, 0.06) 100%);
          color: var(--text-secondary);
          padding: 4.5rem 0 2rem;
        }

        .wave-footer-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .wave-footer-track {
          position: absolute;
          bottom: 0;
          left: 0;
          display: flex;
          width: 200%;
          height: 260px;
          animation: footer-wave 16s linear infinite;
          will-change: transform;
        }

        .wave-footer-track svg {
          width: 50%;
          height: 100%;
          flex-shrink: 0;
          display: block;
        }

        .wave-footer-brand {
          margin-bottom: 0.6rem;
          color: var(--soft-white);
          font-family: var(--font-display);
          font-size: 1.65rem;
          font-weight: 900;
          letter-spacing: -0.04em;
        }

        .wave-footer-brand span {
          color: var(--accent);
        }

        .wave-footer-tagline {
          max-width: 24ch;
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        @keyframes footer-wave {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .wave-footer-inner {
          position: relative;
          z-index: 2;
        }

        .wave-footer-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 2.25rem;
        }

        .wave-footer-heading {
          margin-bottom: 1rem;
          color: var(--soft-white);
          font-family: var(--font-display);
          font-size: 1.45rem;
          font-weight: 700;
          letter-spacing: -0.03em;
        }

        .wave-footer-subheading {
          margin-bottom: 1rem;
          color: var(--soft-white);
          font-family: var(--font-display);
          font-size: 1.05rem;
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .wave-footer-form {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .wave-footer-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .wave-footer-input {
          width: 100%;
          height: 42px;
          padding: 0 0.85rem;
          border: 1px solid var(--border-strong);
          border-radius: var(--radius-sm);
          background: rgba(246, 244, 240, 0.85);
          backdrop-filter: blur(6px);
          color: var(--soft-white);
          font-size: 0.9rem;
          outline: none;
          transition: border-color var(--transition);
        }

        .wave-footer-input::placeholder {
          color: var(--muted-text);
        }

        .wave-footer-input:focus {
          border-color: var(--accent);
        }

        .wave-footer-submit {
          width: 100%;
          min-height: 42px;
          padding: 0.65rem 1rem;
        }

        .wave-footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          font-size: 0.92rem;
        }

        .wave-footer-link {
          color: var(--text-secondary);
          transition: color var(--transition);
          width: fit-content;
        }

        .wave-footer-link:hover {
          color: var(--accent);
        }

        .wave-footer-address {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          font-style: normal;
          font-size: 0.92rem;
          color: var(--text-secondary);
        }

        .wave-footer-socials {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .wave-footer-social-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-strong);
          background: rgba(246, 244, 240, 0.75);
          color: var(--soft-white);
          transition: background var(--transition), color var(--transition), border-color var(--transition), transform var(--transition);
        }

        .wave-footer-social-btn:hover {
          background: var(--accent);
          border-color: var(--accent);
          color: var(--hero-page);
          transform: translateY(-2px);
        }

        .wave-footer-top-btn {
          background: rgba(255, 72, 41, 0.12);
          border: 1px solid rgba(255, 72, 41, 0.3);
          color: var(--accent);
          padding: 0.55rem 1.05rem;
          border-radius: var(--radius-sm);
          font-size: 0.84rem;
          font-weight: 700;
          transition: background var(--transition);
        }

        .wave-footer-top-btn:hover {
          background: rgba(255, 72, 41, 0.2);
        }

        .wave-footer-bottom {
          margin-top: 3rem;
          padding-top: 1.75rem;
          border-top: 1px solid var(--border);
          text-align: center;
          font-size: 0.85rem;
          color: var(--muted-text);
        }

        @media (max-width: 1024px) {
          .wave-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .wave-footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wave-footer-track {
            animation: none;
          }
        }
      `}</style>
    </footer>
  );
}
