import { stats } from '../data/stats';
import '../styles/ProblemSection.css';

export default function ProblemSection() {
  const cards = [
    {
      title: 'Högutbildade utan rätt roll',
      icon: 'academics',
      problem: 'Akademiker väntar trots hög efterfrågan.',
      consequence: 'Flaskhalsen är träffsäker matchning, inte antalet jobb.',
      stats: [
        '≈ 104 500 arbetslösa akademiker (juli 2025)',
        '5 % arbetslöshet bland akademiker',
        'Ökning jämfört med 2023: +1 procentenhet',
      ],
      source: stats.unemployedAcademics.sourceLabel,
      note: 'Källa enligt arbetsmarknadsstatistik; detaljer som inskrivningskategori ligger i underlaget.',
    },
    {
      title: 'Fördröjd etablering efter examen',
      icon: 'establishment',
      problem: 'Examen följs inte av rätt första steg.',
      consequence: 'Momentum tappas och karriärstarten försenas.',
      stats: [
        '84 % etablerade efter 1-1,5 år',
        '14 % svag eller osäker etablering',
        '2 % helt utanför arbetsmarknaden',
      ],
      source: stats.graduateEstablishment.sourceLabel,
      note: '8 % osäker + 6 % svag = 14 %; källa enligt etableringsstatistik.',
    },
    {
      title: 'Startups som dör av fel team - inte brist på idéer',
      icon: 'startup',
      problem: 'Startups tappar fart av fel team och svag struktur.',
      consequence: 'Idén faller inte - teamet och samarbetet gör det.',
      stats: [
        '23 %: fel team / fel kompetens',
        '42 %: "No Market Need" (ofta kopplat till teamets sammansättning)',
        '29 %: kapital tar slut',
      ],
      source: stats.failingStartups.sourceLabel,
      note: 'Flera orsaker kan förekomma samtidigt; siffror summerar till mer än 100 %.',
    },
  ];

  const renderIcon = (type) => {
    switch (type) {
      case 'academics':
        return (
          <svg className="problem-icon problem-icon--academics" viewBox="0 0 64 64" role="presentation" focusable="false">
            <path d="M8 22 32 12l24 10-24 10-24-10Z" />
            <path d="M16 28v10c0 4 7 8 16 8s16-4 16-8V28" />
            <path d="M48 30v8" />
          </svg>
        );
      case 'establishment':
        return (
          <svg className="problem-icon problem-icon--establishment" viewBox="0 0 64 64" role="presentation" focusable="false">
            <circle cx="32" cy="32" r="22" />
            <path d="M32 16v16l10 6" />
          </svg>
        );
      case 'startup':
      default:
        return (
          <svg className="problem-icon problem-icon--startup" viewBox="0 0 64 64" role="presentation" focusable="false">
            <path d="M32 10c10 4 14 14 10 26-2.5 8-8 12-10 13-2-1-7.5-5-10-13C18 24 22 14 32 10Z" />
            <path d="M32 26c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3Z" />
            <path d="M24 56c0-4 2-8 8-8s8 4 8 8" />
          </svg>
        );
    }
  };

  return (
    <section className="problem-section" id="problem">
      <div className="problem-container">
        <h2>När rätt kompetens inte möter rätt projekt</h2>
        <p className="problem-lead">
          Talang finns men matchningen fungerar inte. Resultatet är felrekryteringar, försenad etablering och
          startups som tappar fart eller lägger ner i onödan.
        </p>
        <div className="problem-cards">
          {cards.map((card) => (
            <div className="problem-card" key={card.title}>
              <div className="problem-icon-wrap" aria-hidden="true">
                {renderIcon(card.icon)}
              </div>
              <h3>{card.title}</h3>
              <p className="problem-line"><span className="problem-label">Problem:</span> {card.problem}</p>
              <p className="problem-line"><span className="problem-label">Konsekvens:</span> {card.consequence}</p>
              <ul className="problem-bullets">
                {card.stats.map((text, idx) => (
                  <li key={idx}>{text}</li>
                ))}
              </ul>
              <p className="problem-source">{card.source}</p>
              {card.note ? <p className="problem-note">{card.note}</p> : null}
            </div>
          ))}
        </div>
        <div className="problem-bridge">
          <p className="bridge-lead">Gemensamt för alla tre problem:</p>
          <p className="bridge-body">
            Samma rotorsak - brist på struktur, filtrering och rätt matchning tidigt.{' '}
            <span className="bridge-strong">Det är här TUBOC kommer in.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
