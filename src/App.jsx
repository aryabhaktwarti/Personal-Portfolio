import { useEffect, useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import QuantumBackground from './components/QuantumBackground';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import QmlIdsShowcase from './components/QmlIdsShowcase';
import Projects from './components/Projects';
import Internship from './components/Internship';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';
import { navLinks } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-navy text-textWhite">
      <LoadingScreen />
      <QuantumBackground />
      <CursorGlow />
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <About />
        <Skills />
        <QmlIdsShowcase />
        <Projects />
        <Internship />
        <Certifications />
      </main>

      <Contact />
      <BackToTop />
    </div>
  );
}
