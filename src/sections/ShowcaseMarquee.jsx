import projects from '../data/projects';

const rowOneItems = [
  { img: '/images/craftwell-main.webp', label: 'Craftwell Interiors 3D Showcase', projectId: 1 },
  { img: '/images/taskflow-main.webp', label: 'TaskFlow SaaS Kanban & KPIs', projectId: 2 },
  { img: '/images/teerthara-main.png', label: 'Teerthara Spiritual Concierge Showcase', projectId: 3 },
  { img: '/images/craftwell-detail-1.webp', label: 'Craftwell Architectural UI', projectId: 1 },
  { img: '/images/taskflow-detail-1.webp', label: 'TaskFlow Analytics Overview', projectId: 2 },
  { img: '/images/teerthara-detail-1.png', label: 'Teerthara Temple Services', projectId: 3 },
  { img: '/images/craftwell-detail-2.webp', label: 'Craftwell Consultation Flow', projectId: 1 },
];

const rowTwoItems = [
  { img: '/images/taskflow-detail-2.webp', label: 'TaskFlow Sprint Management', projectId: 2 },
  { img: '/images/teerthara-detail-2.png', label: 'Teerthara Wedding & Cultural Coordination', projectId: 3 },
  { img: '/images/craftwell-main.webp', label: 'Craftwell 3D Interior Portfolio', projectId: 1 },
  { img: '/images/taskflow-main.webp', label: 'TaskFlow Full-Stack Platform', projectId: 2 },
  { img: '/images/teerthara-main.png', label: 'Teerthara Spiritual Journeys', projectId: 3 },
  { img: '/images/craftwell-detail-2.webp', label: 'Craftwell Materials & Gallery', projectId: 1 },
  { img: '/images/taskflow-detail-1.webp', label: 'TaskFlow FastAPI + PostgreSQL', projectId: 2 },
];

export default function ShowcaseMarquee({ onSelectProject }) {
  const openById = (id) => {
    const found = projects.find((p) => p.id === id);
    if (found && onSelectProject) onSelectProject(found);
  };

  return (
    <section
      aria-label="Project Showcase Marquee"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'clamp(4rem, 8vw, 8rem)',
        paddingBottom: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}
    >
      {/* Track 1: Scrolls Left */}
      <div className="marquee-wrapper">
        <div className="marquee-track-left">
          {[...rowOneItems, ...rowOneItems].map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="marquee-card"
              onClick={() => openById(item.projectId)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openById(item.projectId)}
              aria-label={`View ${item.label}`}
            >
              <img src={item.img} alt={item.label} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Track 2: Scrolls Right */}
      <div className="marquee-wrapper">
        <div className="marquee-track-right">
          {[...rowTwoItems, ...rowTwoItems].map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="marquee-card"
              onClick={() => openById(item.projectId)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openById(item.projectId)}
              aria-label={`View ${item.label}`}
            >
              <img src={item.img} alt={item.label} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
