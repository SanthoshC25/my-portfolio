import { motion } from 'framer-motion';

const services = [
  {
    num: '01',
    title: 'Full-Stack Web Apps',
    description:
      'End-to-end scalable web applications engineered for speed, high SEO performance, and seamless user journeys from database to browser.',
  },
  {
    num: '02',
    title: 'ASP.NET Core & APIs',
    description:
      'Enterprise-grade C# / .NET Core backend architectures, secure RESTful APIs, authentication systems, and business workflow automation.',
  },
  {
    num: '03',
    title: 'React & Modern UI',
    description:
      'Responsive, component-driven interfaces with fluid micro-interactions, clean accessibility, and sub-second page load performance.',
  },
  {
    num: '04',
    title: 'Database Architecture',
    description:
      'Normalized relational schemas, query optimization, and high-reliability data pipelines built on PostgreSQL, MSSQL, and MySQL.',
  },
  {
    num: '05',
    title: 'Cloud & Deployment',
    description:
      'Production hosting on AWS and Linux environments with CI/CD pipelines, SSL security, and automated zero-downtime releases.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        backgroundColor: '#FFFFFF',
        color: '#0C0C0C',
        borderTopLeftRadius: 'clamp(36px, 6vw, 72px)',
        borderTopRightRadius: 'clamp(36px, 6vw, 72px)',
        borderBottomLeftRadius: 'clamp(36px, 6vw, 72px)',
        borderBottomRightRadius: 'clamp(36px, 6vw, 72px)',
        padding: 'clamp(4rem, 9vw, 8rem) clamp(20px, 5vw, 60px)',
      }}
    >
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(3.2rem, 12vw, 9.5rem)',
            textTransform: 'uppercase',
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            color: '#0C0C0C',
            textAlign: 'center',
            marginBottom: 'clamp(3rem, 6vw, 5rem)',
          }}
        >
          SERVICES
        </h2>

        <div>
          {services.map((svc, idx) => (
            <motion.div
              key={svc.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px 32px',
                padding: 'clamp(1.5rem, 3.5vw, 2.5rem) 0',
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                borderBottom:
                  idx === services.length - 1
                    ? '1px solid rgba(12, 12, 12, 0.15)'
                    : 'none',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
                  lineHeight: 0.9,
                  color: '#0C0C0C',
                  fontVariantNumeric: 'tabular-nums',
                  minWidth: '110px',
                }}
              >
                {svc.num}
              </span>

              <div style={{ flex: '1 1 320px', maxWidth: 640 }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'clamp(1.4rem, 2.8vw, 2.2rem)',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.01em',
                    color: '#0C0C0C',
                    marginBottom: 6,
                  }}
                >
                  {svc.title}
                </h3>
                <p
                  style={{
                    fontWeight: 300,
                    fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)',
                    lineHeight: 1.55,
                    color: '#0C0C0C',
                    opacity: 0.65,
                  }}
                >
                  {svc.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
