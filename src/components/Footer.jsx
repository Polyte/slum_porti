import { socialLinks } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <i className="fas fa-play" /> SLAM RUFF
            </a>
            <p>Creating visual stories that inspire and captivate. Every frame is an opportunity to tell something extraordinary.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {['Home', 'About', 'Services', 'Portfolio', 'Clients', 'Contact'].map((label, i) => (
                <li key={label}>
                  <a href={`#${label.toLowerCase()}`}>
                    <i className="fas fa-chevron-right" /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-services">
            <h4>Services</h4>
            <ul>
              {['Photography', 'Videography', 'Post-Production', 'Creative Direction'].map((s) => (
                <li key={s}><a href="#services"><i className="fas fa-chevron-right" /> {s}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-newsletter">
            <h4>Stay Connected</h4>
            <p>Subscribe to get updates on my latest projects and creative insights.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button type="submit"><i className="fas fa-arrow-right" /></button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Slam Ruff. All rights reserved. Made with <i className="fas fa-heart" /></p>
          <div className="footer-social">
            <a href={socialLinks.instagram} aria-label="Instagram" target="_blank" rel="noopener"><i className="fab fa-instagram" /></a>
            <a href={socialLinks.youtube} aria-label="YouTube" target="_blank" rel="noopener"><i className="fab fa-youtube" /></a>
            <a href={socialLinks.tiktok} aria-label="TikTok" target="_blank" rel="noopener"><i className="fab fa-tiktok" /></a>
            <a href={socialLinks.behance} aria-label="Behance" target="_blank" rel="noopener"><i className="fab fa-behance" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
