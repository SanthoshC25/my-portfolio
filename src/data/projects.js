const projects = [
  {
    id: 1,
    index: '01',
    category: 'Interior Design · 3D Web',
    title: 'Craftwell Interiors',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5.3', 'JavaScript', 'GSAP', 'Three.js'],
    description:
      'Crafting Spaces. Creating Experiences. A modern, responsive interior design portfolio showcasing residential and commercial architecture with interactive Three.js 3D elements, GSAP scroll animations, project galleries, consultation forms, and WhatsApp enquiry integration.',
    mainImage: '/images/craftwell-main.webp',
    detailImages: [
      '/images/craftwell-detail-1.webp',
      '/images/craftwell-detail-2.webp',
    ],
    specs: [
      { label: 'Frontend', value: 'HTML5 · CSS3 · Bootstrap 5.3 · JS' },
      { label: '3D & Motion', value: 'Three.js Interactive · GSAP Scroll' },
      { label: 'Lead Capture', value: 'Consultation Forms · WhatsApp Enquiry' },
    ],
    githubUrl: 'https://github.com/SanthoshC25?tab=repositories',
    liveUrl: '#contact',
  },
  {
    id: 2,
    index: '02',
    category: 'Full-Stack SaaS · React & FastAPI',
    title: 'TaskFlow Platform',
    tags: ['React 19', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Bootstrap 5', 'Playwright'],
    description:
      'Full-stack SaaS Project Management Platform combining a React 19 + Vite + Bootstrap 5 frontend (real-time KPI dashboard, dual Kanban Board & Table View, Admin module, Vitest & Playwright E2E) with a FastAPI + SQLAlchemy 2.x + PostgreSQL REST API featuring Argon2 hashing, JWT + HttpOnly refresh rotation, and Vercel/Render/Supabase deployment.',
    mainImage: '/images/taskflow-main.webp',
    detailImages: [
      '/images/taskflow-detail-1.webp',
      '/images/taskflow-detail-2.webp',
    ],
    specs: [
      { label: 'Frontend', value: 'React 19 · Vite · Kanban & Table Views' },
      { label: 'Backend & Auth', value: 'FastAPI · Argon2 · JWT + HttpOnly Rotation' },
      { label: 'Database & Deploy', value: 'PostgreSQL · Alembic · Vercel & Render' },
    ],
    githubUrl: 'https://github.com/SanthoshC25?tab=repositories',
    liveUrl: '#contact',
  },
  {
    id: 3,
    index: '03',
    category: 'Spiritual Concierge · React & Motion',
    title: 'Teerthara',
    tags: ['React 19', 'Vite 6', 'Framer Motion', 'Lucide React', 'CSS3', 'SEO / JSON-LD'],
    description:
      'Spiritual Journeys Seamlessly Guided. A destination-focused spiritual concierge landing page for Guruvayur Temple visits, weddings, premium stays, and cultural experiences in Kerala, featuring animated service showcases with image sliders, interactive Email & WhatsApp concierge outreach, and TravelAgency JSON-LD SEO.',
    mainImage: '/images/teerthara-main.png',
    detailImages: [
      '/images/teerthara-detail-1.png',
      '/images/teerthara-detail-2.png',
    ],
    specs: [
      { label: 'Frontend', value: 'React 19 · Vite 6 · Framer Motion' },
      { label: 'Services UI', value: 'Image Sliders · Smooth Nav · Mobile Drawer' },
      { label: 'Outreach & SEO', value: 'WhatsApp & Email Modal · JSON-LD Schema' },
    ],
    githubUrl: 'https://github.com/SanthoshC25?tab=repositories',
    liveUrl: '#contact',
  },
];

export default projects;
