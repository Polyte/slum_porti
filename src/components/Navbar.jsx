import { useState, useEffect } from 'react';

export default function Navbar({ theme, onThemeToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.pageYOffset > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', icon: 'fa-home', label: 'Home' },
    { href: '#about', icon: 'fa-user', label: 'About' },
    { href: '#services', icon: 'fa-briefcase', label: 'Services' },
    { href: '#portfolio', icon: 'fa-images', label: 'Portfolio' },
    { href: '#clients', icon: 'fa-handshake', label: 'Clients' },
    { href: '#testimonials', icon: 'fa-quote-left', label: 'Reviews' },
    { href: '#contact', icon: 'fa-envelope', label: 'Contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="logo">
          <span className="logo-icon"><i className="fas fa-play" /></span>
          <span className="logo-text">SLAM RUFF</span>
        </a>
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link" onClick={() => setMenuOpen(false)}>
                <i className={`fas ${link.icon}`} /> {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button type="button" className="theme-toggle" onClick={onThemeToggle} aria-label="Toggle theme">
            <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
          </button>
          <button type="button" className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
