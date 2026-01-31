const services = [
  {
    icon: 'fa-camera-retro',
    title: 'Photography',
    desc: 'From intimate portraits to grand events, I capture images that tell your unique story.',
    items: ['Portrait Sessions', 'Event Coverage', 'Product Photography', 'Lifestyle Shoots'],
    price: 'R999',
  },
  {
    icon: 'fa-film',
    title: 'Videography',
    desc: 'Cinematic video production that brings your vision to life with stunning visuals.',
    items: ['Music Videos', 'Brand Films', 'Event Videos', 'Social Content'],
    price: 'R4599',
    featured: true,
  },
  {
    icon: 'fa-wand-magic-sparkles',
    title: 'Post-Production',
    desc: 'Professional editing, color grading, and retouching to transform raw footage.',
    items: ['Video Editing', 'Color Grading', 'Photo Retouching', 'Motion Graphics'],
    price: 'On request',
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header lazy-load">
          <span className="section-tag"><i className="fas fa-briefcase" /> Services</span>
          <h2 className="section-title">What I Offer</h2>
          <p className="section-subtitle">Premium creative services tailored to elevate your brand</p>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.title} className={`service-card lazy-load ${s.featured ? 'featured' : ''}`}>
              {s.featured && <div className="featured-badge"><i className="fas fa-fire" /> Most Popular</div>}
              <div className="service-icon"><i className={`fas ${s.icon}`} /></div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-description">{s.desc}</p>
              <ul className="service-list">
                {s.items.map((item) => (
                  <li key={item}><i className="fas fa-check" /> {item}</li>
                ))}
              </ul>
              <div className="service-price">
                <span className="price-label">Starting at</span>
                <span className="price-value">{s.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
