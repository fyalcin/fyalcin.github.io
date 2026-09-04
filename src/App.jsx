import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Experience from './components/Experience';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setShowTop(!entry.isIntersecting)
    );
    observer.observe(hero);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app-layout">
      <a className="skip-link" href="#main">Skip to content</a>

      <Sidebar activeSection={activeSection} />

      <main className="main-content" id="main">
        <Hero />
        <About />
        <Projects />
        <Publications />
        <Experience />

        <footer className="site-footer">
          <span>FY / {new Date().getFullYear()}</span>
          <div className="footer-links">
            <a href="https://github.com/fyalcin" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/firat-yalcin" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:firat.yalcin@univie.ac.at">Email</a>
          </div>
          <span>Designed in Vienna, Austria.</span>
        </footer>
      </main>

      <button
        type="button"
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        aria-label="Navigate to top"
        title="Navigate to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </div>
  );
}

export default App;
