import { useState } from 'react';
import Navbar from '../components/Navbar';

export default function Hero({ onOpenContact }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();
    const x = ((clientX / width) - 0.5) * 26;
    const y = ((clientY / height) - 0.5) * 18;
    setParallax({ x, y });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top Single-Row Navigation */}
      <Navbar onOpenContact={onOpenContact} />

      {/* Giant Metallic Display Heading */}
      <div className="hero-title-wrap">
        <h1 className="metallic-heading hero-h1">
          HI, I&apos;M SANTHOSH
        </h1>
      </div>

      {/* Stylized 3D Developer Portrait with Mouse Parallax */}
      <div className="hero-character-wrap">
        <picture style={{ width: '100%', height: '100%', display: 'block' }}>
          <source srcSet="/images/hero-3d-character.webp" type="image/webp" />
          <img
            src="/images/hero-3d-character.png"
            alt="Santhosh Kumar - 3D Software Developer Portrait"
            className="hero-character-img"
            width="560"
            height="640"
            fetchPriority="high"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
            }}
          />
        </picture>
      </div>

      {/* Bottom Corners: Tagline Left + Gradient CTA Right */}
      <div className="hero-bottom-bar">
        <p className="hero-tagline">
          A software developer driven by crafting fast, scalable &amp; unforgettable web products
        </p>

        <button
          type="button"
          className="cta-pill"
          onClick={onOpenContact}
        >
          Contact Me
        </button>
      </div>
    </section>
  );
}
