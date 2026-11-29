import { ArrowUp } from 'lucide-react';

export default function Footer({ onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)',
        padding: 'clamp(3rem, 6vw, 4.5rem) clamp(20px, 5vw, 48px) 2rem',
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '28px',
          paddingBottom: '2.5rem',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {/* Left Wordmark */}
        <div>
          <span
            className="metallic-heading"
            style={{ fontSize: '2.2rem', display: 'block', lineHeight: 1 }}
          >
            SANTHOSH
          </span>
          <span
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              display: 'block',
              marginTop: 6,
            }}
          >
            Software Developer · ASP.NET &amp; React
          </span>
        </div>

        {/* Center Social Links */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          <a
            href="https://www.linkedin.com/in/santhosh-kumar-c-8b25a327b/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-btn"
            style={{ textDecoration: 'none' }}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/SanthoshC25?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-btn"
            style={{ textDecoration: 'none' }}
          >
            GitHub
          </a>
          <a
            href="mailto:santhoshmails2002@gmail.com"
            className="nav-btn"
            style={{ textDecoration: 'none' }}
          >
            Email
          </a>
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-silver)',
              color: 'var(--text-silver)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
            }}
          >
            <ArrowUp size={18} />
          </button>

          <button type="button" className="cta-pill" onClick={onOpenContact}>
            Let&apos;s Talk
          </button>
        </div>
      </div>

      {/* Bottom Sub-bar */}
      <div
        style={{
          maxWidth: 1180,
          margin: '1.5rem auto 0',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
        }}
      >
        <span>© {new Date().getFullYear()} Santhosh Kumar. All rights reserved.</span>
        <span>Built for speed, clarity &amp; precision.</span>
      </div>
    </footer>
  );
}
