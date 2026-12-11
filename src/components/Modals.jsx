import { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Mail, ExternalLink } from 'lucide-react';

export function ProjectModal({ project, onClose, onInquire }) {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-modal)',
        background: 'rgba(0, 0, 0, 0.82)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 860,
          background: 'var(--bg-modal)',
          border: '1.5px solid rgba(215, 226, 234, 0.25)',
          borderRadius: 28,
          padding: 'clamp(22px, 4vw, 36px)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project modal"
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#d8b4fe',
          }}
        >
          {project.index} · {project.category}
        </span>

        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            marginTop: 4,
            marginBottom: 14,
            paddingRight: 40,
          }}
        >
          {project.title}
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: '5px 14px',
                borderRadius: 9999,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.78rem',
                color: 'var(--text-silver)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <p
          style={{
            fontWeight: 300,
            fontSize: '1rem',
            lineHeight: 1.65,
            color: 'rgba(255, 255, 255, 0.85)',
            marginBottom: 24,
          }}
        >
          {project.description}
        </p>

        {/* Main Showcase Image */}
        <div
          style={{
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)',
            marginBottom: 20,
            background: 'var(--bg-surface)',
          }}
        >
          <img
            src={project.mainImage}
            alt={project.title}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Engineering Specs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
            marginBottom: 28,
          }}
        >
          {project.specs.map((spec) => (
            <div
              key={spec.label}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 16,
                padding: '14px 16px',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontSize: '0.72rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted)',
                  marginBottom: 4,
                }}
              >
                {spec.label}
              </span>
              <span style={{ fontSize: '0.9rem', fontWeight: 500, color: '#FFFFFF' }}>
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="outline-pill"
          >
            GitHub Repositories <ExternalLink size={14} />
          </a>

          <button
            type="button"
            className="cta-pill"
            onClick={() => {
              onClose();
              onInquire(project.title);
            }}
          >
            Inquire About Similar Project <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ContactModal({ isOpen, onClose, defaultSubject = '' }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: defaultSubject || 'Website Development',
    brief: '',
  });
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry: ${form.service} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\nProject Brief:\n${form.brief}`
    );
    window.location.href = `mailto:santhoshmails2002@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Get In Touch"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-modal)',
        background: 'rgba(0, 0, 0, 0.82)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 540,
          background: 'var(--bg-modal)',
          border: '1.5px solid rgba(215, 226, 234, 0.25)',
          borderRadius: 28,
          padding: 'clamp(24px, 4vw, 36px)',
          position: 'relative',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact modal"
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#d8b4fe',
          }}
        >
          Start a Conversation
        </span>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '2rem',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            marginTop: 4,
            marginBottom: 8,
          }}
        >
          Get In Touch
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 22 }}>
          Direct email:{' '}
          <a
            href="mailto:santhoshmails2002@gmail.com"
            style={{ color: 'var(--text-silver)', textDecoration: 'underline' }}
          >
            santhoshmails2002@gmail.com
          </a>
        </p>

        {sent ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <CheckCircle2 size={44} color="#4ade80" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Email Client Opened</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 20 }}>
              Your message is pre-filled and ready to send to santhoshmails2002@gmail.com.
            </p>
            <button
              type="button"
              className="outline-pill"
              onClick={() => {
                setSent(false);
                onClose();
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <input
              type="text"
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={inputStyle}
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={inputStyle}
            />
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              style={inputStyle}
            >
              <option value="Website Development">Website Development</option>
              <option value="Landing Page Development">Landing Page Development</option>
              <option value="Full-Stack Web Applications">Full-Stack Web Applications</option>
              <option value="SaaS Development">SaaS Development</option>
              <option value="Website Maintenance & Support">Website Maintenance &amp; Support</option>
            </select>
            <textarea
              required
              rows={4}
              placeholder="Tell me about your project or role..."
              value={form.brief}
              onChange={(e) => setForm({ ...form, brief: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
            <button type="submit" className="cta-pill" style={{ width: '100%', marginTop: 6 }}>
              Send Message <Mail size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: 14,
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-subtle)',
  color: '#FFFFFF',
  fontFamily: 'var(--font-body)',
  fontSize: '0.95rem',
  outline: 'none',
};
