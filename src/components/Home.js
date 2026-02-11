import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';
import ProblemSection from './ProblemSection';
import ChartsSection from './ChartsSection';
import SolutionSection from './SolutionSection';

function Home() {
  const [activeModal, setActiveModal] = useState(null);
  const [showRelease, setShowRelease] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setShowRelease(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  const handleInterestClick = () => {
    navigate('/kontakt', { state: { presetReason: 'Intresseanmälan (pilot/release)' } });
  };

  const handleSmoothScroll = (event, targetId) => {
    if (event) event.preventDefault();
    const el = document.getElementById(targetId);
    if (!el) return;

    // Match ProgressNav behavior: smooth scroll with slight offset for the fixed header
    const headerOffset = 80;
    const elementTop = el.getBoundingClientRect().top + window.scrollY;
    const targetPosition = elementTop - headerOffset;

    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  };

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const original = document.body.style.overflow;
    document.body.style.overflow = activeModal ? 'hidden' : original || '';
    return () => {
      document.body.style.overflow = original;
    };
  }, [activeModal]);

  const howItems = [
    {
      title: 'Ansökan och verifiering',
      body:
        'Alla användare och startups granskas innan de får tillgång till plattformen. Detta säkerställer kvalitet, seriositet och rätt förväntningar från start.',
    },
    {
      title: 'Strukturerade kompetensprofiler',
      body:
        'Användare bygger tydliga profiler som visar erfarenhet, kompetens, mål och önskad roll - exempelvis medgrundare, teammedlem eller specialist.',
    },
    {
      title: 'Dubbelriktad matchning',
      body:
        'Startups söker och filtrerar efter specifik kompetens, samtidigt som individer hittar projekt som matchar deras ambition, engagemangsnivå och utvecklingsfas.',
    },
    {
      title: 'Säker samverkan',
      body:
        'Plattformen erbjuder intern chatt samt färdiga mallar för NDA, samarbetsavtal och ägarstruktur för att underlätta tryggt samarbete.',
    },
    {
      title: 'Stöd för utveckling',
      body:
        'TUBOC ger tillgång till guider, utbildningar, verktyg och resurser som hjälper team att ta nästa steg på ett strukturerat sätt.',
    },
  ];

  const diffItems = [
    'Samlar verifierad kompetens, granskade startups och relevanta resurser i ett sammanhängande ekosystem.',
    'Ger tillgång till utbildningar och kunskap från aktörer med lång praktisk erfarenhet - inte generiskt eller teoretiskt innehåll.',
    'Tillhandahåller digitala verktyg och färdiga mallar som används i verkliga bolag och faktiska samarbeten.',
    'Kopplar användare till rätt organisationer, program och stödformer som många har rätt till men få känner till eller vet hur de ska nyttja.',
    'Är varken helt öppen eller helt stängd - utan nischad, kvalitetsstyrd och byggd för verklig framdrift.',
    'Fokuserar på att snabbt ta användare från intresse till konkreta nästa steg: samarbete, team eller bolagsbildning.',
  ];

  return (
    <div className="landing-content" id="top">
      {showRelease && (
        <div className="release-bubble animate-in">
          <button
            type="button"
            className="release-close"
            aria-label="Stäng meddelande"
            onClick={() => setShowRelease(false)}
          >
            ×
          </button>
          <p className="release-kicker">Release</p>
          <p className="release-title">Sommar 2025</p>
          <p className="release-body">Är du redo att gå först? Bli pilot och säkra din plats.</p>
          <button className="release-btn" type="button" onClick={handleInterestClick}>
            Anmäl intresse
          </button>
        </div>
      )}
      <section className="intro-section" id="var-tjanst">
        <div className="intro-main-grid">
          <div className="intro-body">
            <h1>TUBOC</h1> 
            <h3>Där idéer och kompetens möts.</h3>
            <p className="intro-lead">
              En digital, kvalitetsstyrd plattform där studenter, nyexaminerade,
              startups och HR avdelningar möts för att starta, utveckla och skala seriösa projekt. Vi
              kombinerar verifierade profiler, granskade bolag och tydliga nästa steg.
            </p>

            <div className="intro-tags">
              <p className="intro-tags-label">Vilka använder TUBOC?</p>
              <div className="intro-tags-list">
                <span className="intro-tag">Universitets- och YH-studenter</span>
                <span className="intro-tag">Nyexaminerade</span>
                <span className="intro-tag">HR och rekrytering</span>
                <span className="intro-tag">Tidig & etablerad startup</span>
              </div>
            </div>


            
          </div>
        </div>



        <div className="intro-columns">
          <div className="intro-card">
            <p className="intro-card-title">Så fungerar TUBOC</p>
            <ul className="intro-list">
              {howItems.slice(0, 2).map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.body}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="intro-card-toggle"
              onClick={() => setActiveModal('how')}
              aria-expanded={activeModal === 'how'}
            >
              <span className="toggle-icon">+</span>
              Visa mer
            </button>
          </div>
          <div className="intro-card">
            <p className="intro-card-title">Vad gör TUBOC annorlunda?</p>
            <ul className="intro-list">
              {diffItems.slice(0, 2).map((item, idx) => (
                <li key={`${item}-${idx}`}>{item}</li>
              ))}
            </ul>
            <button
              type="button"
              className="intro-card-toggle"
              onClick={() => setActiveModal('diff')}
              aria-expanded={activeModal === 'diff'}
            >
              <span className="toggle-icon">+</span>
              Visa mer
            </button>
          </div>
        </div>
        {activeModal && (
          <div className="intro-modal-backdrop" role="dialog" aria-modal="true">
            <div className="intro-modal">
              <div className="intro-modal-header">
                <h3>
                  {activeModal === 'how' ? 'Så fungerar TUBOC' : 'Vad gör TUBOC annorlunda?'}
                </h3>
                <button className="intro-modal-close" onClick={() => setActiveModal(null)} aria-label="Stäng">
                  ×
                </button>
              </div>
              <ul className="intro-modal-list">
                {(activeModal === 'how' ? howItems : diffItems).map((item, idx) => (
                  <li key={item.title || idx}>
                    {typeof item === 'string' ? (
                      item
                    ) : (
                      <>
                        <strong>{item.title}:</strong> {item.body}
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <button className="intro-modal-close-btn" onClick={() => setActiveModal(null)}>
                Stäng
              </button>
            </div>
          </div>
        )}
        <div className="intro-actions">
              <a className="btn btn-primary" href="mailto:hello@tuboc.se">Boka demo</a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={(e) => handleSmoothScroll(e, 'charts')}
              >
                Se siffror
              </button>
            </div>
      </section>

      <ProblemSection />
      <ChartsSection />
      <SolutionSection />
    </div>
  );
}

export default Home;