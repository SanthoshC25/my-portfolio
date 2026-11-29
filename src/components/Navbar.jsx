export default function Navbar({ onOpenContact }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="nav-header">
      <button type="button" className="nav-btn" onClick={() => scrollTo('about')}>
        About
      </button>
      <button type="button" className="nav-btn" onClick={() => scrollTo('services')}>
        Services
      </button>
      <button type="button" className="nav-btn" onClick={() => scrollTo('projects')}>
        Projects
      </button>
      <button type="button" className="nav-btn" onClick={onOpenContact}>
        Contact
      </button>
    </header>
  );
}
