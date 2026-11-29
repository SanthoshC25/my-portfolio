import experience from '../data/experience';
import skills from '../data/skills';

export default function Experience() {
  const allSkills = skills.flatMap((cat) => cat.skills.map((s) => s.name));

  return (
    <section
      id="experience"
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: 'clamp(3rem, 7vw, 6rem) clamp(16px, 4vw, 48px)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '48px',
            alignItems: 'start',
          }}
        >
          {/* Experience Column */}
          <div>
            <p
              style={{
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: 12,
              }}
            >
              Experience
            </p>

            {experience.map((exp) => (
              <div
                key={exp.id}
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 24,
                  padding: '28px',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#d8b4fe',
                    marginBottom: 8,
                  }}
                >
                  {exp.period}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.6rem',
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                    marginBottom: 4,
                  }}
                >
                  {exp.company}
                </h3>
                <p
                  style={{
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: 'var(--text-silver)',
                    marginBottom: 12,
                  }}
                >
                  {exp.role} · {exp.domain}
                </p>
                <p
                  style={{
                    fontWeight: 300,
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    color: 'var(--text-muted)',
                  }}
                >
                  {exp.description}
                </p>
              </div>
            ))}
          </div>

          {/* Core Stack Column */}
          <div>
            <p
              style={{
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: 12,
              }}
            >
              Core Stack &amp; Tools
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {allSkills.map((name) => (
                <span
                  key={name}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 9999,
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-silver)',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
