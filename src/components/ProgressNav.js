import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/ProgressNav.css';

const sections = [
  { id: 'top', label: 'Start' },
  { id: 'problem', label: 'Problem' },
  { id: 'charts', label: 'Siffror' },
  { id: 'solution', label: 'Lösning' },
];

export default function ProgressNav() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [active, setActive] = useState('top');
  const [navBottom, setNavBottom] = useState(32);
  const footerVisibleRef = useRef(false);

  useEffect(() => {
    if (!isHome) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!isHome) return undefined;

    const updateActive = () => {
      const middle = window.innerHeight * 0.35; // Track which section crosses 35% viewport
      let current = sections[0].id;

      sections.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= middle && rect.bottom >= middle) {
          current = id;
        }
      });

      setActive((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, [isHome]);

  useEffect(() => {
    if (!isHome) return undefined;

    const footer = document.querySelector('.footer');
    if (!footer) return undefined;

    const computeBottom = (visible) => {
      const footerHeight = footer.getBoundingClientRect().height || 0;
      return visible ? Math.max(footerHeight + 24, 80) : 32;
    };

    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          footerVisibleRef.current = entry.isIntersecting;
          setNavBottom(computeBottom(entry.isIntersecting));
        });
      },
      { threshold: 0.05 }
    );

    footerObserver.observe(footer);

    const handleResize = () => {
      setNavBottom(computeBottom(footerVisibleRef.current));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      footerObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [isHome]);

  const handleClick = (id) => {
    if (!isHome) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActive(id);
    }
  };

  if (!isHome) return null;

  return (
    <nav
      className="progress-nav"
      aria-label="Snabblänkar mellan sektioner"
      style={{ bottom: `${navBottom}px` }}
    >
      {sections.map((section) => (
        <button
          key={section.id}
          className={`progress-dot ${active === section.id ? 'is-active' : ''}`}
          onClick={() => handleClick(section.id)}
          aria-label={section.label}
        >
          <span className="progress-label">{section.label}</span>
        </button>
      ))}
    </nav>
  );
}