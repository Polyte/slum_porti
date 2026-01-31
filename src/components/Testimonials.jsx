const testimonials = [
  { text: 'SLUM Ruff has an incredible eye for detail. The photos from our wedding day were absolutely stunning!', name: 'Sarah Johnson', role: 'Wedding Client' },
  { text: 'The brand video exceeded all expectations. Professional quality, creative vision, and delivered ahead of schedule!', name: 'Michael Chen', role: 'Tech Startup CEO' },
  { text: 'Working with Slam was an amazing experience. The creative direction and attention to detail made our product photos stand out!', name: 'Emily Rodriguez', role: 'Brand Manager' },
];

function getInitials(name) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header lazy-load">
          <span className="section-tag"><i className="fas fa-quote-left" /> Testimonials</span>
          <h2 className="section-title">Client Feedback</h2>
          <p className="section-subtitle">What people are saying about working with me</p>
        </div>
        <div className="testimonials-slider">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card lazy-load">
              <div className="testimonial-rating">
                {[1, 2, 3, 4, 5].map((i) => <i key={i} className="fas fa-star" />)}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-initials">{getInitials(t.name)}</div>
                <div className="author-info">
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
