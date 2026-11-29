import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Cloud, Database, Cpu } from 'lucide-react';

const bioText =
  "I'm Santhosh Kumar, a Software Developer currently building enterprise web applications at Iris Medical Solution in the ASP.NET domain. I specialize in fast React interfaces, scalable .NET Core APIs, SQL databases, and AWS cloud architecture — turning complex ideas into clean, client-ready digital products.";

function RevealWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity, display: 'inline-block', marginRight: '0.28em' }}>
      {word}
    </motion.span>
  );
}

export default function About({ onOpenContact }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const floatLeft = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const floatRight = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const words = bioText.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: 'clamp(5rem, 11vw, 9rem) 20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: 920,
          margin: '0 auto',
          position: 'relative',
          textAlign: 'center',
        }}
      >
        {/* 4 Floating 3D-Styled Glass Tech Emblems in Corners */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -16,
            left: '2%',
            x: floatLeft,
            pointerEvents: 'none',
            padding: 14,
            borderRadius: 20,
            background: 'linear-gradient(135deg, rgba(118,33,176,0.28), rgba(255,255,255,0.06))',
            border: '1px solid rgba(215,226,234,0.22)',
            boxShadow: '0 12px 32px rgba(118,33,176,0.25)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
          }}
        >
          <Code2 size={28} color="#bbccd7" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -8,
            right: '2%',
            x: floatRight,
            pointerEvents: 'none',
            padding: 14,
            borderRadius: 20,
            background: 'linear-gradient(135deg, rgba(182,0,168,0.28), rgba(255,255,255,0.06))',
            border: '1px solid rgba(215,226,234,0.22)',
            boxShadow: '0 12px 32px rgba(182,0,168,0.25)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
          }}
        >
          <Cloud size={28} color="#e5b8ff" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 10,
            left: '4%',
            x: floatLeft,
            pointerEvents: 'none',
            padding: 14,
            borderRadius: 20,
            background: 'linear-gradient(135deg, rgba(100,105,115,0.28), rgba(255,255,255,0.06))',
            border: '1px solid rgba(215,226,234,0.2)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
          }}
        >
          <Database size={26} color="#D7E2EA" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 14,
            right: '4%',
            x: floatRight,
            pointerEvents: 'none',
            padding: 14,
            borderRadius: 20,
            background: 'linear-gradient(135deg, rgba(190,76,0,0.28), rgba(255,255,255,0.06))',
            border: '1px solid rgba(215,226,234,0.22)',
            boxShadow: '0 12px 32px rgba(190,76,0,0.2)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
          }}
        >
          <Cpu size={26} color="#ffd0b0" />
        </motion.div>

        {/* Heading */}
        <h2
          className="metallic-heading"
          style={{
            fontSize: 'clamp(3rem, 11vw, 8.5rem)',
            marginBottom: '2.5rem',
          }}
        >
          ABOUT ME
        </h2>

        {/* Scroll-Linked Text Reveal Bio */}
        <p
          style={{
            fontSize: 'clamp(1.2rem, 2.6vw, 2.05rem)',
            fontWeight: 400,
            lineHeight: 1.48,
            color: '#FFFFFF',
            maxWidth: 780,
            margin: '0 auto 3rem',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <RevealWord
                key={i}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>

        <button type="button" className="cta-pill" onClick={onOpenContact}>
          Contact Me
        </button>
      </div>
    </section>
  );
}
