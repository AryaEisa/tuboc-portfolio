import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/FAQ.css';

const faqSections = [
	{
   title: 'Top 10 vanliga frågor',
  items: [
    {
      question: '1) Vad ingår i medlemskapet?',
      answer: [
        'Som medlem får du tillgång till en verifierad kompetensdatabas där startups, idébärare och specialister kan hitta varandra på ett strukturerat sätt.',
        'Medlemskapet inkluderar även utbildningsresurser, mallar och underlag såsom NDA, aktieägaravtal och andra viktiga dokument.',
        'Den största nyttan är länken mellan idé, startup och rätt kompetens - vilket gör entreprenörskap betydligt enklare och mer genomförbart.',
      ],
    },
   {
  question: '2) Vad betalar jag egentligen för?',
  answer: [
    'Du betalar för tillgång till en trygg och strukturerad miljö där kvalitet prioriteras.',
    'Vi arbetar kontinuerligt med att förbättra plattformen och göra vägen till entreprenörskap enklare och tydligare.',
    'TUBOC försöker inte konkurrera med inkubatorer eller andra aktörer - tvärtom är vi öppna för samarbeten och kompletterar befintliga ekosystem.',
    'Du betalar för ett strukturerat system som kopplar idébärare till rätt kompetens, kompetens till rätt idéer och HR till unik och relevant kompetens.',
    'Allt är byggt för att spara tid, minska osäkerhet och göra samarbeten enklare att komma igång med.',
  ],
},
    {
      question: '3) Vad händer om en startup inte kan betala lön?',
      answer: [
        'Det är vanligt i tidiga skeden och inget hinder på TUBOC.',
        'Ni sätter era egna avtal: det kan vara delägarskap i stället för lön, konsultupplägg, framtida ersättning eller en kombination.',
        'Vi kan hjälpa er med förslag på upplägg och processer för att hitta en lösning som är rimlig för alla parter.',
      ],
    },
    {
      question: '4) Kan samarbeten se olika ut?',
      answer: [
        'Ja. En startup kan ha investerare och anlita kompetens som konsult, medan en idébärare kan söka en co-founder som blir delägare.',
        'TUBOC är flexibel och anpassad för olika typer av samarbeten i tidiga faser.',
      ],
    },
    {
      question: '5) Hur arbetar ni med säkerhet och skydd av idéer?',
      answer: [
        'Vi tillhandahåller flera typer av underlag, såsom NDA, aktieägaravtal och samarbetsmallar, som alla medlemmar kan ta del av.',
        'Vi kan även komma in och hjälpa till praktiskt vid behov.',
        'Vi gör vårt yttersta och hårdaste arbete för att skydda din integritet och dina idéer.',
      ],
    },
    {
      question: '6) Äger TUBOC min idé eller mitt arbete?',
      answer: [
        'Nej. Allt du skapar äger du själv eller tillsammans med ditt team.',
        'TUBOC gör inga anspråk på idéer, kod, affärsmodeller eller avtal.',
      ],
    },
    {
      question: '7) Hur vet jag att personer på plattformen är seriösa?',
      answer: [
        'Alla profiler och projekt granskas innan de godkänns.',
        'Detta minskar risken för oseriösa aktörer och höjer kvaliteten på matchningar och samarbeten.',
      ],
    },
    {
      question: '8) Kan TUBOC hjälpa oss även efter matchning?',
      answer: [
        'Ja. Vi kan vid behov hjälpa till med struktur, förslag på processer och hur ni kan ta samarbetet vidare på ett hållbart sätt.',
      ],
    },
    {
      question: '9) Vad gör jag om någon bryter mot reglerna eller fular sig?',
      answer: [
        'Om du märker oseriöst beteende ska du rapportera det till oss så snart som möjligt.',
        'I de flesta fall börjar vi åtgärda ärendet inom några timmar.',
        'Trygghet och förtroende är alltid vår högsta prioritet.',
      ],
    },
    {
      question: '10) Är TUBOC rätt för mig även om jag är tidigt i min resa?',
      answer: [
        'Ja. TUBOC är byggt just för tidiga skeden - när idéer, team och samarbeten fortfarande formas.',
        'Du behöver inte ha allt klart för att komma igång.',
      ],
    },
  ],
},

	{
		title: 'Allmänt om TUBOC',
		items: [
			{
				question: 'Vad är TUBOC?',
				answer: [
					'TUBOC är en kompetensportal och community där idéer, startups och människor med relevant kompetens möts. Plattformen är byggd för samarbete och medskapande, inte traditionellt jobbsökande.',
				],
			},
			{
				question: 'Vem är TUBOC till för?',
				answer: ['TUBOC riktar sig till:'],
				list: [
					'studenter och nyexaminerade',
					'personer med efterfrågad kompetens',
					'entreprenörer och tidiga startups',
					'i vissa fall HR och rekryterare (under strikt policy)',
					'Gemensamt är viljan att bidra, samarbeta och bygga något tillsammans.',
				],
			},
			{
				question: 'Är TUBOC öppet för alla?',
				answer: [
					'Nej. TUBOC är varken helt öppet eller helt stängt. Alla profiler och projekt granskas innan de godkänns för att säkerställa kvalitet, trygghet och relevans.',
				],
			},
			{
				question: 'Är TUBOC en jobbsajt?',
				answer: ['Nej. Fokus är samarbete och medskapande snarare än traditionella jobbannonser.'],
			},
		],
	},
	{
		title: 'Konto, åtkomst & verifiering',
		items: [
			{
				question: 'Hur skapar jag ett konto på TUBOC?',
				answer: [
					'Skicka in en ansökan, fyll i din profil (kompetens eller projekt) och invänta godkännande. Du får besked via den e-post du registrerat.',
				],
			},
			{
				question: 'Vad innebär verifiering av profiler?',
				answer: ['Verifiering innebär att vi granskar informationen i din profil, till exempel:'],
				list: ['kompetens och bakgrund', 'syfte med att använda plattformen', 'projektbeskrivning (om tillämpligt)', 'Detta minskar falska profiler och skapar bättre matchningar.'],
			},
			{
				question: 'Hur lång tid tar verifieringsprocessen?',
				answer: ['Normalt 1-3 arbetsdagar beroende på kö och profilens omfattning.'],
			},
			{
				question: 'Kan min ansökan nekas?',
				answer: ['Ja, om profilen inte uppfyller kvalitetskraven eller bryter mot policyn. Du kan komplettera och ansöka igen.'],
			},
			{
				question: 'Kostar det något att använda TUBOC?',
answer: [
  'Ja, TUBOC erbjuder olika abonnemang beroende på hur du använder plattformen.',
  'För personer som vill bidra med sin kompetens finns ett abonnemang från 149 kr per månad eller 1 500 kr per år.',
  'För startups och idéägare finns abonnemang från 400 kr per månad exklusive moms eller 4 000 kr per år exklusive moms.',
  'HR och rekryterare kan få tillgång under strikt policy, från 600 kr per månad eller 7 000 kr per år.',
  'Företag med flera HR-representanter kan erbjudas skräddarsydda paket.',
],

			},
		],
	},
	{
		title: 'För dig med kompetens',
		items: [
			{
				question: 'Kan jag gå med utan egen idé?',
				answer: ['Ja. Du kan gå med för att bidra med din kompetens, hitta projekt eller bli del av ett team i ett tidigt skede.'],
			},
			{
				question: 'Hur hittar jag projekt som passar min kompetens?',
				answer: ['Bygg en tydlig profil och använd filtrering/matchning. Du kan också bli kontaktad av idéägare som söker din kompetens.'],
			},
			{
				question: 'Kan jag vara med i flera projekt samtidigt?',
				answer: ['Ja, så länge du och projekten kommer överens om scope och tid.'],
			},
			{
				question: 'Vad förväntas av mig som deltagare i ett projekt?',
				answer: ['Transparens kring tid/åtagande, respektfull kommunikation och att leverera enligt överenskommet scope.'],
			},
		],
	},
	{
		title: 'För entreprenörer & idéägare',
		items: [
			{
				question: 'Jag har en idé men inget team - kan TUBOC hjälpa mig?',
				answer: [
					'Ja. Beskriv din idé, vad du söker för kompetens och vilken typ av samarbete du vill ha. Därefter kan rätt personer hitta dig - eller så söker du själv.',
				],
			},
			{
				question: 'Hur presenterar jag min idé på ett tryggt sätt?',
				answer: ['Dela det som behövs för att attrahera rätt kompetens. För känsliga detaljer kan du använda NDA och stegvis delning.'],
			},
			{
				question: 'Hur skyddas min idé på plattformen?',
				answer: ['Vi uppmuntrar respekt för immateriella rättigheter. Vid behov kan NDA och tydliga samarbetsramar användas innan känslig information delas.'],
			},
			{
				question: 'Äger TUBOC min idé eller mitt projekt?',
				answer: ['Nej. Allt innehåll, idéer och projekt ägs av dig och ditt team. TUBOC gör inga anspråk på användarnas arbete.'],
			},
			{
				question: 'Kan jag ta in både teknisk och affärsmässig kompetens?',
				answer: ['Ja. Du kan söka brett - utvecklare, designers, produkt, growth, affärsutveckling m.m.'],
			},
		],
	},
	{
		title: 'Matchning & samarbete',
		items: [
			{
				question: 'Hur fungerar matchningen på TUBOC?',
				answer: ['Matchning sker baserat på kompetensområden, projektbehov, roller och mål. Du kan både söka aktivt och bli kontaktad.'],
			},
			{
				question: 'Kan jag både söka och bli kontaktad av andra?',
				answer: ['Ja. Du kan själv initiera kontakt och även bli inbjuden till projekt som matchar din profil.'],
			},
			{
				question: 'Hur inleder man ett samarbete på plattformen?',
				answer: ['Börja med dialog, definiera scope och roller, och dokumentera överenskommelsen.'],
			},
			{
				question: 'Finns det stöd för avtal eller NDA?',
				answer: ['Ja, vi rekommenderar NDA och enkla samarbetsavtal innan känslig information delas.'],
			},
		],
	},
	{
		title: 'HR & rekryterare',
		items: [
			{
				question: 'Kan HR-personer och rekryterare använda TUBOC?',
				answer: ['Ja, i vissa fall och under strikt policy. Rollen är begränsad till headhunting/kompetensidentifiering.'],
			},
			{
				question: 'Vilken typ av HR-åtkomst tillåts?',
				answer: ['Riktad headhunting med relevans för kompetens och projekt - ingen massrekrytering.'],
			},
			{
				question: 'Får HR lägga upp jobbannonser?',
				answer: ['Nej. TUBOC är inte en jobbsajt och tillåter inte traditionella jobbannonser.'],
			},
			{
				question: 'Vad är skillnaden mellan headhunting och traditionell rekrytering på TUBOC?',
				answer: ['Fokus är på relevans och tidiga samarbeten, inte bred annonsering. Kontakter ska vara riktade och respektfulla.'],
			},
			{
				question: 'Vad händer om HR bryter mot policyn?',
				answer: ['Överträdelse kan leda till varning, tidsbegränsad avstängning eller permanent borttagning.'],
			},
		],
	},
	{
		title: 'Trygghet, regler & policy',
		items: [
			{
				question: 'Vilka regler gäller för beteende på plattformen?',
				answer: ['Respektfull och professionell kommunikation. Nolltolerans mot mobbning, trakasserier och diskriminering.'],
			},
			{
				question: 'Hur arbetar TUBOC mot mobbning och diskriminering?',
				answer: ['Alla profiler granskas, klagomål hanteras skyndsamt, och överträdelser kan leda till avstängning.'],
			},
			{
				question: 'Vad händer om någon bryter mot reglerna?',
				answer: ['Åtgärder kan vara varning, tillfällig avstängning eller permanent borttagning, beroende på allvarlighetsgrad.'],
			},
			{
				question: 'Hur rapporterar jag olämpligt beteende?',
				answer: ['Använd rapporteringsfunktionen eller kontakta support. Bifoga gärna kontext och bevis för snabb hantering.'],
			},
		],
	},
	{
		title: 'Företag & organisationer',
		items: [
			{
				question: 'Kan etablerade företag använda TUBOC?',
				answer: ['I vissa fall, ja. Etablerade startups eller organisationer kan godkännas om deras syfte är relevant och i linje med plattformens mål.'],
			},
			{
				question: 'Vad krävs för att ett företag ska bli godkänt?',
				answer: ['Tydligt syfte, relevans mot plattformens mål och respekt för policyn.'],
			},
			{
				question: 'Hur skiljer sig TUBOC från traditionella rekryteringsplattformar?',
				answer: ['Fokus på samarbete i tidiga skeden, kompetensmatchning och medskapande - inte massannonsering.'],
			},
		],
	},
	{
		title: 'Kontakt & support',
		items: [
			{
				question: 'Hur kontaktar jag TUBOC?',
				answer: ['Kontakta oss via kontaktformuläret eller maila hello@tuboc.se.'],
			},
			{
				question: 'Var kan jag lämna feedback eller förslag?',
				answer: ['Via kontaktformuläret eller vår community-kanal.'],
			},
			{
				question: 'Hur får jag hjälp om jag stöter på problem?',
				answer: ['Hör av dig till support så återkommer vi så snart som möjligt.'],
			},
		],
	},
];

export default function FAQ() {
	const [openKey, setOpenKey] = useState(null);
	const [showTop10, setShowTop10] = useState(false);
	const navigate = useNavigate();

	const toggle = (key) => {
		setOpenKey((current) => (current === key ? null : key));
	};

	const handleBack = () => {
		navigate('/');
		window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
	};

	return (
		<section className="faq-section" id="faq">
			<div className="page-back">
				<button type="button" className="page-back-btn" onClick={handleBack}>
					← Tillbaka hem
				</button>
			</div>
			<div className="faq-container">
				<header className="faq-header">
					<div className="faq-header-text">
						<h2>Vanliga frågor (FAQ)</h2>
						<p>Snabb överblick över hur TUBOC fungerar för idébärare, kompetens och headhunters.</p>
					</div>
				</header>

				<div className="faq-sections">
					{faqSections.map((section, sIdx) => {
						const isTop = sIdx === 0;
						const sectionOpen = !isTop || showTop10;
						return (
							<div className="faq-section-block" key={section.title}>
								<div className="faq-section-heading">
									<h3 className="faq-section-title">{section.title}</h3>
									{isTop && (
										<button
											className="faq-section-toggle"
											onClick={() => setShowTop10((v) => !v)}
											aria-expanded={sectionOpen}
											type="button"
										>
											<span className="faq-section-toggle-icon" aria-hidden="true">{sectionOpen ? '−' : '+'}</span>
											<span className="sr-only">{sectionOpen ? 'Dölj Top 10' : 'Visa Top 10'}</span>
										</button>
									)}
								</div>
								{sectionOpen && (
									<div className="faq-list">
										{section.items.map((item, idx) => {
											const key = `${sIdx}-${idx}`;
											const isOpen = openKey === key;
											return (
												<article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={key}>
													<button
														className="faq-toggle"
														onClick={() => toggle(key)}
														aria-expanded={isOpen}
														aria-controls={`faq-panel-${key}`}
														id={`faq-trigger-${key}`}
														type="button"
													>
														<span className="faq-question">{item.question}</span>
														<span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
													</button>

													<div
														id={`faq-panel-${key}`}
														className="faq-answer"
														role="region"
														aria-labelledby={`faq-trigger-${key}`}
														aria-hidden={!isOpen}
														style={{ maxHeight: isOpen ? '1200px' : '0px' }}
													>
														{item.answer.map((p, i) => (
															<p key={i}>{p}</p>
														))}
														{item.list && (
															<ul>
																{item.list.map((li, j) => (
																	<li key={j}>{li}</li>
																))}
															</ul>
														)}
													</div>
												</article>
											);
										})}
									</div>
								)}
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}