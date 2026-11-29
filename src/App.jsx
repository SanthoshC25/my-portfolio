import { useState } from 'react';
import Hero from './sections/Hero';
import ShowcaseMarquee from './sections/ShowcaseMarquee';
import About from './sections/About';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Footer from './components/Footer';
import { ProjectModal, ContactModal } from './components/Modals';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');

  const openContact = (subject = '') => {
    setContactSubject(typeof subject === 'string' ? subject : '');
    setContactOpen(true);
  };

  return (
    <>
      <main>
        <Hero onOpenContact={() => openContact()} />
        <ShowcaseMarquee onSelectProject={setSelectedProject} />
        <About onOpenContact={() => openContact()} />
        <Services />
        <Projects onSelectProject={setSelectedProject} />
        <Experience />
      </main>

      <Footer onOpenContact={() => openContact()} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(projectTitle) => openContact(projectTitle)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultSubject={contactSubject}
      />
    </>
  );
}
