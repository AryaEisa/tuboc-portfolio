import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import '../styles/ApplyPartner.css';

const processSteps = [
  'Vi tar emot er förfrågan via formuläret.',
  'Vi återkommer samma dag eller inom 1-2 arbetsdagar.',
  'Vi bokar första mötet och tar allt vidare därifrån.',
];

const origins = [
  'Inkubator',
  'Science Park',
  'Skol- och utbildningsorganisation',
  'Myndighet',
  'Almi',
  'Övrigt',
];

export default function ApplyPartner() {
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [form, setForm] = useState({
    name: '',
    title: '',
    company: '',
    origin: '',
    phone: '',
    email: '',
    orgNumber: '',
    message: '',
  });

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
          title: form.title,
          origin: form.origin,
          org_number: form.orgNumber,
          message: form.message,
          form_type: 'Partnerskap',
        },
        'b7xPg5xMNp6bnslXE'
      )
      .then(() => {
        setStatusMessage('Tack! Ansökan är skickad.');
      })
      .catch(() => {
        setStatusMessage('Kunde inte skicka just nu. Försök igen eller mejla partners@tuboc.se.');
      })
      .finally(() => setSending(false));
  };

  const handleBack = () => {
    navigate('/');
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    <section className="apply-section">
      <div className="page-back">
        <button type="button" className="page-back-btn" onClick={handleBack}>
          ← Tillbaka hem
        </button>
      </div>
      <div className="apply-container">
        <div className="apply-hero" id="apply-top">
          <p className="apply-eyebrow">Partnerskap</p>
          <h1>Ansök för att bli samarbetspartner</h1>
          <p className="apply-lead">
            Vi är öppna för olika sorters samarbeten. Fyll i formuläret så matchar vi snabbt rätt kontakt och återkommer.
          </p>
          <div className="apply-tags">
            <span>Återkoppling samma dag eller 1-2 arbetsdagar</span>
            <span>Snabbt första möte</span>
          </div>
        </div>

        <div className="apply-grid">
          <div className="apply-card apply-card-form" id="ansokan-form">
            <div className="apply-card-head">
              <p className="apply-card-kicker">Kontaktformulär</p>
              <h2>Berätta vem du är</h2>
              <p className="apply-helper">Vi prioriterar arbetsmejl för organisationskontakter.</p>
            </div>
            <form className="apply-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label className="form-field">
                  <span>Namn *</span>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="För- och efternamn" />
                </label>
                <label className="form-field">
                  <span>Titel *</span>
                  <input name="title" value={form.title} onChange={handleChange} required placeholder="Exempel: Partneransvarig" />
                </label>
                <label className="form-field">
                  <span>Företag *</span>
                  <input name="company" value={form.company} onChange={handleChange} required placeholder="Organisation eller bolag" />
                </label>
                <label className="form-field">
                  <span>Var kontaktar du ifrån? *</span>
                  <select name="origin" value={form.origin} onChange={handleChange} required>
                    <option value="" disabled>
                      Välj alternativ
                    </option>
                    {origins.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="form-field">
                  <span>Telefonnummer *</span>
                  <input name="phone" value={form.phone} onChange={handleChange} required placeholder="+46..." />
                </label>
                <label className="form-field">
                  <span>Arbetsmejl *</span>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="namn@organisation.se" />
                </label>
                <label className="form-field">
                  <span>Organisationsnummer (om finns)</span>
                  <input name="orgNumber" value={form.orgNumber} onChange={handleChange} placeholder="Ex: 559999-1234" />
                </label>
                <label className="form-field form-field-full">
                  <span>Meddelande *</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Beskriv kort vad ni erbjuder och vad ni söker i samarbetet"
                  />
                </label>
              </div>
              <button className="apply-btn primary apply-submit" type="submit" disabled={sending}>
                {sending ? 'Skickar...' : 'Skicka ansökan'}
              </button>
              {statusMessage && <p className="apply-status">{statusMessage}</p>}
            </form>
          </div>

          <div className="apply-card apply-card-info" id="krav">
            <div className="apply-card-head">
              <p className="apply-card-kicker">Process</p>
              <h2>Så här går det till</h2>
            </div>
            <ul className="apply-process">
              {processSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="apply-openness">
              <h3>Vi är öppna för olika samarbeten</h3>
              <p>
                Vi samarbetar gärna med inkubatorer, science parks, utbildningsaktörer, myndigheter, Almi och andra partners.
                Hör av dig även om ditt upplägg inte passar exakt i listan - vi hittar en väg.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
