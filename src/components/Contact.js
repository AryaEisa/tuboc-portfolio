import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import '../styles/Contact.css';

const reasons = [
	'Vill veta mer om er tjänst',
	'Intresserad investerare',
	'Önskar bli kontaktad',
	'Intresseanmälan (pilot/release)',
	'Övrigt',
];

export default function Contact() {
	const navigate = useNavigate();
	const location = useLocation();
	const formRef = useRef(null);
	const presetReason = location.state?.presetReason || '';
	const [sending, setSending] = useState(false);
	const [statusMessage, setStatusMessage] = useState('');
	const [form, setForm] = useState({
		name: '',
		email: '',
		phone: '',
		reason: presetReason,
		company: '',
		message: '',
	});

	useEffect(() => {
		if (!presetReason) return;
		setForm((prev) => ({ ...prev, reason: presetReason }));
		if (formRef.current) {
			formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}, [presetReason]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setSending(true);
		setStatusMessage('');

		emailjs
			.send(
				'service_19r9etc',
				'template_0i9d2ch',
				{
					from_name: form.name,
					reply_to: form.email,
					phone: form.phone,
					company: form.company,
					reason: form.reason,
					message: form.message,
					form_type: 'Kontakt',
				},
				'b7xPg5xMNp6bnslXE'
			)
			.then(() => {
				setStatusMessage('Tack! Ditt meddelande är skickat.');
			})
			.catch(() => {
				setStatusMessage('Kunde inte skicka just nu. Försök igen eller mejla hello@tuboc.se.');
			})
			.finally(() => setSending(false));
	};

	const handleBack = () => {
		navigate('/');
		window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
	};

	const handleInterestShortcut = () => {
		setForm((prev) => ({ ...prev, reason: 'Intresseanmälan (pilot/release)' }));
		if (formRef.current) {
			formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	};

	return (
		<section className="contact-section">
			<div className="page-back">
				<button type="button" className="page-back-btn" onClick={handleBack}>
					← Tillbaka hem
				</button>
			</div>
			<div className="contact-container">
				<header className="contact-hero" id="kontakt-top">
					<p className="contact-eyebrow">Kontakt</p>
					<h1>Hör av dig till TUBOC</h1>
					<p className="contact-lead">
						Välj kontaktorsak, lämna dina uppgifter och skriv ett meddelande så återkommer vi snabbt.
					</p>
					<div className="contact-tags">
						<span>Återkoppling inom 1-2 arbetsdagar</span>
						<span>Prioriterar arbetsmejl</span>
					</div>
				</header>

				<div className="contact-grid">
					<div className="contact-card contact-card-form" ref={formRef}>
						<div className="contact-card-head">
							<p className="contact-kicker">Kontaktformulär</p>
							<h2>Berätta vad du behöver</h2>
							<p className="contact-helper">Vi svarar via mejl eller telefon beroende på vad du anger.</p>
						</div>
						<form className="contact-form" onSubmit={handleSubmit}>
							<div className="contact-grid-fields">
								<label className="contact-field">
									<span>Namn *</span>
									<input name="name" value={form.name} onChange={handleChange} required placeholder="För- och efternamn" />
								</label>
								<label className="contact-field">
									<span>E-post *</span>
									<input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="namn@domän.se" />
								</label>
								<label className="contact-field">
									<span>Telefon</span>
									<input name="phone" value={form.phone} onChange={handleChange} placeholder="+46..." />
								</label>
								<label className="contact-field">
									<span>Företag/organisation</span>
									<input name="company" value={form.company} onChange={handleChange} placeholder="Valfritt" />
								</label>
								<label className="contact-field">
									<span>Kontaktorsak *</span>
									<select name="reason" value={form.reason} onChange={handleChange} required>
										<option value="" disabled>Välj alternativ</option>
										{reasons.map((option) => (
											<option key={option} value={option}>{option}</option>
										))}
									</select>
								</label>
								<label className="contact-field contact-field-full">
									<span>Meddelande *</span>
									<textarea
										name="message"
										value={form.message}
										onChange={handleChange}
										required
										rows={4}
										placeholder="Beskriv kort vad du behöver hjälp med"
									/>
								</label>
							</div>
							<button className="contact-btn primary" type="submit" disabled={sending}>
								{sending ? 'Skickar...' : 'Skicka meddelande'}
							</button>
							{statusMessage && <p className="contact-status">{statusMessage}</p>}
						</form>
					</div>

					<div className="contact-card contact-card-info">
						<div className="contact-card-head">
							<p className="contact-kicker">Så svarar vi</p>
							<h2>Snabb återkoppling</h2>
						</div>
						<ul className="contact-points">
							<li>Vi försöker återkomma inom 1-2 arbetsdagar.</li>
							<li>För tydligare ärenden: ange kontaktorsak och kort kontext.</li>
							<li>Vi prioriterar arbetsmejl för partner- och investerarärenden.</li>
						</ul>
						<div className="contact-direct">
							<h3>Direktkontakt</h3>
							<p>
								Mail: <a href="mailto:hello@tuboc.se">hello@tuboc.se</a><br />
								Telefon: <a href="tel:+46762316606">+46 76 231 66 06</a>
							</p>
						</div>
						<div className="contact-interest">
							<h3>Intresseanmälan</h3>
							<p>Bli pilot för releasen 2025. Klicka nedan så förifyller vi din kontaktorsak.</p>
							<button className="contact-btn secondary" type="button" onClick={handleInterestShortcut}>
								Fyll i intresseanmälan
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
