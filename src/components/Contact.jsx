import { useState } from 'react';
import { contactInfo, socialLinks } from '../data/siteData';

const SPLASH_IMAGE = 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-splash parallax-wrap">
        <div className="contact-splash-bg parallax-img" style={{ backgroundImage: `url(${SPLASH_IMAGE})` }} />
        <div className="contact-splash-overlay" />
      </div>
      <div className="container contact-content">
        <div className="section-header lazy-load">
          <span className="section-tag"><i className="fas fa-envelope" /> Contact</span>
          <h2 className="section-title">Lets Create Together</h2>
          <p className="section-subtitle">Ready to start your next project? Get in touch!</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info lazy-load">
            <h3>Get In Touch</h3>
            <p>Have a project in mind? Lets discuss how we can bring your vision to life.</p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-envelope" /></div>
                <div className="contact-text">
                  <span className="label">Email</span>
                  <a href={'mailto:' + contactInfo.email}>{contactInfo.email}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-phone" /></div>
                <div className="contact-text">
                  <span className="label">Phone</span>
                  <a href={'tel:' + contactInfo.phoneLink}>{contactInfo.phone}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-location-dot" /></div>
                <div className="contact-text">
                  <span className="label">Address</span>
                  <span>{contactInfo.address}</span>
                </div>
              </div>
            </div>
            <div className="contact-social">
              <h4>Follow @slum_ralph</h4>
              <div className="social-links">
                <a href={socialLinks.instagram} className="social-btn" aria-label="Instagram" target="_blank" rel="noopener"><i className="fab fa-instagram" /></a>
                <a href={socialLinks.youtube} className="social-btn" aria-label="YouTube" target="_blank" rel="noopener"><i className="fab fa-youtube" /></a>
                <a href={socialLinks.tiktok} className="social-btn" aria-label="TikTok" target="_blank" rel="noopener"><i className="fab fa-tiktok" /></a>
                <a href={socialLinks.twitter} className="social-btn" aria-label="Twitter" target="_blank" rel="noopener"><i className="fab fa-twitter" /></a>
                <a href={socialLinks.linkedin} className="social-btn" aria-label="LinkedIn" target="_blank" rel="noopener"><i className="fab fa-linkedin-in" /></a>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper lazy-load">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name"><i className="fas fa-user" /> Your Name</label>
                <input type="text" id="name" name="name" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="email"><i className="fas fa-envelope" /> Your Email</label>
                <input type="email" id="email" name="email" placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="service"><i className="fas fa-briefcase" /> Service Interested In</label>
                <select id="service" name="service">
                  <option value="">Select a service...</option>
                  <option value="photography">Photography</option>
                  <option value="videography">Videography</option>
                  <option value="editing">Post-Production</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message"><i className="fas fa-message" /> Your Message</label>
                <textarea id="message" name="message" rows={5} placeholder="Tell me about your project..." required />
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                <i className="fas fa-paper-plane" /> {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
