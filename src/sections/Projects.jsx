import { ArrowUpRight } from 'lucide-react';
import projects from '../data/projects';

export default function Projects({ onSelectProject }) {
  return (
    <section
      id="projects"
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: 'clamp(5rem, 10vw, 8rem) clamp(16px, 4vw, 48px) clamp(3rem, 6vw, 5rem)',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <h2
          className="metallic-heading"
          style={{
            fontSize: 'clamp(3.2rem, 12vw, 9.5rem)',
            textAlign: 'center',
            marginBottom: 'clamp(3rem, 6vw, 5rem)',
          }}
        >
          PROJECTS
        </h2>

        <div>
          {projects.map((project, idx) => (
            <div key={project.id} className="project-sticky-wrapper">
              <article
                className="project-sticky-card"
                style={{
                  top: `${24 + idx * 28}px`,
                }}
              >
                {/* Card Header */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '18px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 900,
                        fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
                        lineHeight: 1,
                        color: 'var(--text-silver)',
                      }}
                    >
                      {project.index}
                    </span>

                    <div>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '0.78rem',
                          fontWeight: 500,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: 'var(--text-muted)',
                          marginBottom: 2,
                        }}
                      >
                        {project.category}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          fontSize: 'clamp(1.35rem, 2.6vw, 2.1rem)',
                          textTransform: 'uppercase',
                          letterSpacing: '-0.01em',
                          color: '#FFFFFF',
                          lineHeight: 1.1,
                        }}
                      >
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="outline-pill"
                    onClick={() => onSelectProject(project)}
                  >
                    Case Study <ArrowUpRight size={15} />
                  </button>
                </div>

                {/* Asymmetric Bento Grid */}
                <div className="bento-grid">
                  <div className="bento-left">
                    {project.detailImages.map((imgSrc, imgIdx) => (
                      <div
                        key={imgIdx}
                        className="bento-img-box"
                        onClick={() => onSelectProject(project)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && onSelectProject(project)}
                        aria-label={`Inspect ${project.title} detail ${imgIdx + 1}`}
                      >
                        <img
                          src={imgSrc}
                          alt={`${project.title} interface detail ${imgIdx + 1}`}
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="bento-right">
                    <div
                      className="bento-img-box"
                      onClick={() => onSelectProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && onSelectProject(project)}
                      aria-label={`Inspect ${project.title} showcase`}
                    >
                      <img
                        src={project.mainImage}
                        alt={`${project.title} 3D showcase`}
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
