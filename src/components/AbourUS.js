import "../styles/AboutUs.css";
import { useNavigate } from "react-router-dom";
import Arya from "../images/Arya.png";
import Ali from "../images/Ali.png";
import Hossein from "../images/Hossein.jpg";
import Reyhaneh from "../images/Reyhane.png";

const team = [
      
  {

    name: "Arya Eisa",
    role: "Projektledare & Frontendutvecklare",
    img: Arya,
    bio: "Driver produktvisionen och bygger upplevelsen i gränssnittet - från idé till fungerande plattform.",
    links: {
      linkedin: "https://www.linkedin.com/in/hosseinghzadeh/",
      portfolio: "https://aryaeisa.com",
    },
  },
  {
    name: "Ali Kouravand",
    role: "Solution Architect",
    img: Ali,
    bio: "Ansvarar för arkitektur, tekniska val och skalbarhet - så att TUBOC håller när användarna växer.",
    links: {
      linkedin: "https://www.linkedin.com/in/ali-kouravand-a77937267 ",
      portfolio: "",
    },
  },
  {
    name: "Hossein Ghadirzadeh",
    role: "Senior Fullstackutvecklare",
    img: Hossein,
    bio: "Bygger stabil backend och smarta integrationer - med fokus på kvalitet, säkerhet och prestanda.",
    links: {
      linkedin: "https://linkedin.com/in/hossein-ghadirzadeh/",
      portfolio: "https://github.com/hosseinghzadeh",
    },
  },
  {
    name: "Reyhaneh Khoshooei",
    role: "UI/UX & Interaction Designer",
    img: Reyhaneh,
    bio: "Skapar tydliga flöden och en design som känns modern, enkel och mänsklig - utan onödigt brus.",
    links: {
      linkedin: "https://linkedin.com/in/reyhaneh-khoshooei ",
      portfolio: "https://behance.net/reyhaneh-khoshooei",
    },
  },

];

function Avatar({ src, alt, fallback }) {
  if (src) {
    return <img className="about-avatar" src={src} alt={alt} loading="lazy" />;
  }
  return (
    <div className="about-avatar about-avatar--placeholder" aria-label={alt}>
      {fallback}
    </div>
  );
}

export default function AboutUs() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/");
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const handleContact = () => {
    navigate("/kontakt");
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <section className="about-us-section">
      <div className="page-back">
        <button type="button" className="page-back-btn" onClick={handleBack}>
          ← Tillbaka hem
        </button>
      </div>
      <div className="about-us-container">
        <header className="about-us-header">
          <h2>Om oss</h2>
          <p className="about-us-lead">
            Har du kompetens och idéer - men känner att din potential fastnar på
            vägen? Eller är du entreprenören som vet vad du vill bygga, men saknar
            exakt rätt personer och resurser för att ta nästa steg?
          </p>
        </header>

        <div className="about-us-content">
          <p>
            <strong>TUBOC</strong> är en kompetensportal och community där vi matchar
            människor och projekt baserat på <strong>faktisk kompetens</strong>,
            tydliga behov och gemensamma mål. Vi vill minska glappet mellan
            <strong> potential och verklighet</strong> - så att idéer inte stannar vid
            “tänk om”.
          </p>

          <div className="about-us-values">
            <div className="about-us-value">
              <h3>Kompetens före titel</h3>
              <p>Här spelar det roll vad du kan, vad du söker och hur du vill bidra.</p>
            </div>
            <div className="about-us-value">
              <h3>Kvalitet framför kvantitet</h3>
              <p>Vi granskar profiler och projekt för att hålla nivån och minska brus.</p>
            </div>
            <div className="about-us-value">
              <h3>Tydlighet & respekt</h3>
              <p>Tydliga roller, förväntningar och rättvisa samarbeten från start.</p>
            </div>
          </div>

          <p className="about-us-note">
            Vi ser TUBOC som ett sammanhang där man hjälper varandra - som ett lag,
            nästan som en familj - men med struktur, ansvar och respekt.
          </p>

          <div className="about-us-ethos">
            <h3>Vår värdegrund</h3>
            <p>
              På TUBOC råder nolltolerans mot mobbning, trakasserier och diskriminering i alla former.
              Alla människor ska kunna delta på lika villkor, känna sig trygga och bli bemötta med respekt.
            </p>
            <p>
              Vi arbetar aktivt för jämlikhet och jämställdhet, oavsett kön, könsidentitet, bakgrund,
              religion, funktionsvariation, sexuell läggning eller erfarenhetsnivå.
            </p>
            <p className="about-us-ethos-subheading">Hos oss bedöms människor utifrån:</p>
            <ul>
              <li>sin kompetens</li>
              <li>sitt engagemang</li>
              <li>sin vilja att bidra</li>
              <li>inte utifrån fördomar eller hierarkier</li>
            </ul>
          </div>
        </div>

        <section className="about-us-team" aria-label="Teamet bakom TUBOC">
          <h3>Teamet bakom TUBOC</h3>

          <div className="about-us-team-grid">
            {team.map((m) => (
              <article className="about-card" key={m.name}>
                <Avatar
                  src={m.img}
                  alt={`${m.name} profilbild`}
                  fallback={m.name
                    .split(" ")
                    .slice(0, 2)
                    .map((x) => x[0])
                    .join("")
                    .toUpperCase()}
                />

                <div className="about-card-body">
                  <div className="about-card-title">
                    <h4>{m.name}</h4>
                    <p className="about-card-role">{m.role}</p>
                  </div>

                  <p className="about-card-bio">{m.bio}</p>

                  <div className="about-card-links">
                    {m.links.linkedin && (
                      <a
                        href={m.links.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="about-link about-link--linkedin"
                      >
                        LinkedIn
                      </a>
                    )}
                    {m.links.portfolio && (
                      <a
                        href={m.links.portfolio}
                        target="_blank"
                        rel="noreferrer"
                        className="about-link about-link--portfolio"
                      >
                        Portfolio
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="about-us-cta">
          <p>
            Vill du bidra med din kompetens eller hitta rätt team för din idé?
          </p>
          <button className="about-us-cta-btn about-us-cta-btn--dark" type="button" onClick={handleContact}>
            Kontakta oss
          </button>
        </div>
      </div>
    </section>
  );
}
