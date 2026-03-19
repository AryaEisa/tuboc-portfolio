import '../styles/Footer.css';
import { Link, useNavigate } from 'react-router-dom';
import tiktokIcon from '../images/tiktik.png';
import linkedinIcon from '../images/linkedin.png';
import instagramIcon from '../images/insta.png';
import discordIcon from '../images/discord.png';

const links = [
  { label: 'Hem', target: '/', isRoute: true },
  { label: 'Om oss', target: '/om-oss', isRoute: true },
  { label: 'FAQ', target: '/faq', isRoute: true },
  { label: 'Vår tjänst', target: '/var-tjanst', isRoute: true },
  { label: 'Kontakt', target: '/kontakt', isRoute: true },
];

export default function Footer() {
  const navigate = useNavigate();

  const handleRouteTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const goToApply = () => {
    navigate('/ansok');
    handleRouteTop();
  };

  const goToContact = () => {
    navigate('/kontakt');
    handleRouteTop();
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-col footer-col--links">
            <div className="footer-link-list" id="footer-navigation">
              {links.map((link) => (
                link.isRoute ? (
                  <Link
                    key={link.target}
                    to={link.target}
                    className="footer-link"
                    onClick={handleRouteTop}
                  >
                    {link.label}
                  </Link>
                ) : null
              ))}
            </div>
          </div>

          <div className="footer-col footer-col--social">
            <p className="footer-heading">Följ oss</p>
            <div className="footer-social-links">
              <a href="https://www.tiktok.com/@tuboc.se" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="TikTok">
                <img src={tiktokIcon} alt="TikTok" className="social-icon-img" />
              </a>
              <a href="https://www.linkedin.com/company/tuboc-se/" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                <img src={linkedinIcon} alt="LinkedIn" className="social-icon-img" />
              </a>
              <a href="https://www.instagram.com/tuboc.se/" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Instagram">
                <img src={instagramIcon} alt="Instagram" className="social-icon-img" />
              </a>
            </div>
          </div>

          <div className="footer-col footer-col--community">
            <p className="footer-heading">Join our community</p>
            <div className="footer-community-links">
              <a href="https://discord.gg/dBzkmYUx" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Discord">
                <img src={discordIcon} alt="Discord" className="social-icon-img" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-contact-row">
          <button className="community-btn" type="button" onClick={goToContact}>Kontakta oss</button>
          <button className="community-btn partner-btn" type="button" onClick={goToApply}>
            Ansök samarbetspartner
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TUBOC. Alla rättigheter förbehållna.</p>
      </div>
    </footer>
  );
}
