export default function About() {
  const features = [
    { icon: 'fa-camera', title: 'Photography', desc: 'Stunning shots with artistic flair' },
    { icon: 'fa-video', title: 'Videography', desc: 'Cinematic films that captivate' },
    { icon: 'fa-sliders', title: 'Color Grading', desc: 'Professional post-production' },
    { icon: 'fa-lightbulb', title: 'Creative Direction', desc: 'Concept to completion guidance' },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header lazy-load">
          <span className="section-tag"><i className="fas fa-user" /> About Me</span>
          <h2 className="section-title">The Creative Behind the Camera</h2>
          <p className="section-subtitle">Passionate about capturing moments that tell powerful stories</p>
        </div>
        <div className="about-grid">
          <div className="about-image parallax-wrap">
            <div className="image-frame parallax-img">
              <img src="/assets/slum.png" alt="SLAM Ruff" />
              <div className="image-decoration" />
            </div>
            <div className="experience-badge">
              <span className="exp-number">8+</span>
              <span className="exp-text">Years Experience</span>
            </div>
          </div>
          <div className="about-content lazy-load">
            <h3 className="about-heading">Transforming Ideas Into Visual Excellence</h3>
            <p className="about-text">
              I'm a creative professional specializing in photography, videography, and visual storytelling.
              With years of experience capturing everything from intimate portraits to grand events.
            </p>
            <p className="about-text">
              My approach combines technical expertise with artistic vision. Whether it's a brand campaign,
              music video, or personal portrait session, I'm dedicated to creating content that resonates.
            </p>
            <div className="about-features">
              {features.map((f) => (
                <div key={f.title} className="feature-item">
                  <div className="feature-icon"><i className={`fas ${f.icon}`} /></div>
                  <div className="feature-text">
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#contact" className="btn btn-primary">
              <i className="fas fa-handshake" /> Let's Collaborate
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
