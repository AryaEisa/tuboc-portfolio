import { useNavigate } from 'react-router-dom';
import '../styles/OurService.css';

const steps = [
	{
		title: 'Steg 1 - Registrering',
		body: [
			'Du registrerar dig utifrån den roll som passar dig: kompetens, startup/idébärare eller HR/headhunting (begränsad policy).',
			'Vid registrering beskriver du kort vem du är, vad du söker/erbjuder och syftet med att använda plattformen.',
		],
		bullets: ['Kompetens - bidra med din expertis', 'Startup/idébärare - hitta rätt personer till projektet', 'HR/headhunting - begränsad åtkomst med strikt policy'],
	},
	{
		title: 'Steg 2 - Granskning & återkoppling',
		body: [
			'Vi gör en manuell granskning av din registrering och återkopplar personligt.',
		],
		bullets: ['Godkänd direkt', 'Komplettering krävs - vi hör av oss med frågor', 'Avslag - med tydlig motivering'],
	},
	{
		title: 'Steg 3 - Godkännande & introduktion',
		body: [
			'När du blir godkänd får du en introduktion som visar hur TUBOC fungerar, hur matchning och filtrering går till och hur du använder portalen rätt.',
			'Du går igenom och accepterar vår policy (nolltolerans mot mobbning/diskriminering, inget oseriöst beteende, respekt för människor, idéer och samarbeten).',
		],
	},
	{
		title: 'Steg 4 - Använd kompetensportalen',
		body: [
			'Du får full åtkomst till kärnan: filtrera och sök efter kompetens, projekt eller behov.',
			'Du blir synlig för andra som matchar det du söker/erbjuder och kan initiera dialoger och samarbeten.',
			'Introduktionsstegen finns alltid tillgängliga att gå tillbaka till.',
		],
	},
	{
		title: 'Steg 5 - Samarbete i praktiken',
		body: [
			'När kontakt tas definierar ni roller, förväntningar och upplägg i egen takt.',
			'Ni väljer samarbetsform (co-founder, konsult, annat) och äger era avtal själva.',
			'TUBOC tillhandahåller mallar (NDA, aktieägaravtal m.m.), kan föreslå upplägg och stöttar vid frågor.',
		],
	},
	{
		title: 'Steg 6 - Community & löpande stöd',
		body: [
			'Du ingår i communityn: nå oss direkt, få stöd och ta del av uppdateringar.',
			'Vi förbättrar plattformen kontinuerligt, förenklar entreprenörskap och skapar bättre matchningar över tid.',
		],
	},
];

export default function OurService() {
	const navigate = useNavigate();

	const handleBack = () => {
		navigate('/');
		window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
	};

	return (
		<section className="service-section" id="var-tjanst">
			<div className="page-back">
				<button type="button" className="page-back-btn" onClick={handleBack}>
					← Tillbaka hem
				</button>
			</div>
			<div className="service-container">
				<div className="service-hero" id="service-top">
					<p className="service-kicker">Vår tjänst</p>
					<h1>Kort om tjänsten</h1>
					<p className="service-lead">
						TUBOC är en strukturerad kompetensportal som gör det enklare att koppla samman idébärare, startups, kompetens och i vissa fall HR.
						Här ser du hur tjänsten fungerar i praktiken - steg för steg, från registrering till aktiv användning.
					</p>
				</div>

				<div className="service-steps" id="service-steps">
					<h2>Så fungerar TUBOC - steg för steg</h2>
					<div className="steps-timeline">
						<div className="timeline-line" aria-hidden="true" />
						{steps.map((step, idx) => {
							const isRight = idx % 2 === 1;
							return (
								<article className={`step-card ${isRight ? 'is-right' : 'is-left'}`} key={step.title}>
									<div className="step-badge">{idx + 1}</div>
									<div className="step-body">
										<h3>{step.title}</h3>
										{step.body.map((p, i) => (
											<p key={i}>{p}</p>
										))}
										{step.bullets && (
											<ul>
												{step.bullets.map((b) => (
													<li key={b}>{b}</li>
												))}
											</ul>
										)}
									</div>
								</article>
							);
						})}
					</div>
				</div>

				<div className="service-summary" id="service-summary">
					<h2>Sammanfattning</h2>
					<p>
						TUBOC är inte en engångstjänst utan ett levande system där kvalitet går före kvantitet, struktur minskar risk och människor möts på rätt nivå och i rätt skede.
						Allt är byggt för att göra vägen från idé till fungerande samarbete tydligare, tryggare och mer genomförbar.
					</p>
				</div>
			</div>
		</section>
	);
}