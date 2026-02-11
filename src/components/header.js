import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Header.css';
import logophone from '../images/logo1.png';

const links = [
    { label: 'Hem', href: '/', isRoute: true },
    { label: 'Om oss', href: '/om-oss', isRoute: true },
    { label: 'FAQ', href: '/faq', isRoute: true },
    { label: 'Vår tjänst', href: '/var-tjanst', isRoute: true },
    { label: 'Kontakt', href: '/kontakt', isRoute: true },
];

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const navigate = useNavigate();

    const handleRouteTop = () => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    };

    const goHome = () => {
        closeMenu();
        navigate('/');
        handleRouteTop();
    };

    const toggleMenu = () => setMenuOpen((open) => !open);
    const closeMenu = () => setMenuOpen(false);

    const goToApply = () => {
        closeMenu();
        navigate('/ansok');
        handleRouteTop();
    };

    const goToContact = () => {
        closeMenu();
        navigate('/kontakt');
        handleRouteTop();
    };

    // Load dark mode preference from localStorage
    useEffect(() => {
        const savedDarkMode = localStorage.getItem('tuboc-dark-mode');
        if (savedDarkMode) {
            setIsDark(JSON.parse(savedDarkMode));
        }
    }, []);

    // Update dark mode and save to localStorage
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('tuboc-dark-mode', JSON.stringify(isDark));
    }, [isDark]);

    return (
        <header className={`header ${isDark ? 'is-dark' : ''}`}>
            <Link to="/" className="header-brand" onClick={goHome}>
                <img src={logophone} alt="Tuboc" className="logo" />
                <span className="brand-subtext">Team Up Baed On Competence</span>
            </Link>

            <button
                className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
                aria-label="Öppna stäng meny"
                aria-expanded={menuOpen}
                aria-controls="huvudmeny"
                type="button"
                onClick={toggleMenu}
            >
                <span className="menu-toggle-bar" />
                <span className="menu-toggle-bar" />
                <span className="menu-toggle-bar" />
            </button>

            <nav
                id="huvudmeny"
                className={`header-nav ${menuOpen ? 'is-open' : ''}`}
                aria-label="Huvudmeny"
            >
              
                <ul className="nav-list">
                    {links.map((link) => (
                        <li key={link.label} className="nav-item">
                            {link.isRoute ? (
                                <Link to={link.href} className="nav-link" onClick={() => { closeMenu(); handleRouteTop(); }}>
                                    {link.label}
                                </Link>
                            ) : (
                                <a href={link.href} className="nav-link" onClick={closeMenu}>
                                    {link.label}
                                </a>
                            )}
                        </li>
                    ))}
                    <li className="nav-item nav-item--cta-mobile">
                        <button className="cta-button" type="button" onClick={goToContact}>
                            Kontakta oss
                        </button>
                    </li>
                    <li className="nav-item nav-item--cta-mobile">
                        <button className="cta-button" type="button" onClick={goToApply}>
                            Ansök samarbetspartner
                        </button>
                    </li>
                </ul>
            </nav>

            <div className="header-cta">
                <button
                    className="dark-mode-toggle"
                    onClick={() => setIsDark(!isDark)}
                    aria-label="Toggle dark mode"
                    aria-pressed={isDark}
                    title={isDark ? 'Light mode' : 'Dark mode'}
                >
                    {isDark ? '☀️' : '🌙'}
                </button>
                <button className="cta-button" type="button" onClick={goToContact}>Kontakta oss</button>
                <button className="cta-button" type="button" onClick={goToApply}>
                    Ansök samarbetspartner
                </button>
            </div>
        </header>
    );
}

export default Header;