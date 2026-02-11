import { stats } from '../data/stats';
import '../styles/SolutionSection.css';

function StepCard({ step, index }) {
  return (
    <div className="flow-card">
      <div className="flow-badge">Steg {index + 1}</div>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
    </div>
  );
}

export default function SolutionSection() {
  return (
    <section className="solution-section" id="solution">
      <div className="solution-container">
        <h2>Så löser TUBOC matchningsgapet</h2>

        <div className="solution-flow" aria-label="Process i fyra steg">
          <div className="flow-line" aria-hidden="true" />
          <div className="flow-steps">
            {stats.solutions.map((step, index) => (
              <div
                className={`flow-step ${index % 2 === 0 ? 'flow-step--high' : 'flow-step--low'}`}
                key={step.id}
              >
                <span className="flow-node" aria-hidden="true" />
                <StepCard step={step} index={index} />
              </div>
            ))}
          </div>
        </div>

        <p className="solution-outcome" aria-label="Resultat av processen">
          Resultat: rätt människor möts tidigare - och stannar längre.
        </p>
      </div>
    </section>
  );
}
