import { useState, useEffect, useRef } from 'react';
import { portfolioItems } from '../data/portfolioData';

const ITEMS_PER_PAGE = 6;

function PortfolioItem({ item, index, onClick }) {
  const [revealed, setRevealed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setRevealed(true));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isVideo = item.type === 'video';
  const src = encodeURI(item.src);
  const title = item.title || `${isVideo ? 'Video' : 'Image'} ${index + 1}`;

  return (
    <div
      ref={ref}
      className={`portfolio-item portfolio-flip-card portfolio-item-lazy ${revealed ? 'lazy-revealed' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      <div className="portfolio-flip-inner">
        <div className="portfolio-flip-front">
          {isVideo ? (
            <video src={src} muted loop playsInline preload="metadata" />
          ) : (
            <img src={src} alt={title} loading="lazy" decoding="async" onLoad={() => setImgLoaded(true)} style={{ opacity: imgLoaded ? 1 : 0 }} />
          )}
        </div>
        <div className="portfolio-flip-back">
          <div className="portfolio-item-info">
            <h3 className="portfolio-item-title">{title}</h3>
            <p className="portfolio-item-type">
              <i className={`fas ${isVideo ? 'fa-video' : 'fa-image'}`} /> {isVideo ? 'Video' : 'Photo'}
            </p>
            <button type="button" className="portfolio-action-btn view-btn" aria-label="View">
              <i className="fas fa-expand" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio({ onOpenLightbox }) {
  const [filter, setFilter] = useState('all');
  const [displayedCount, setDisplayedCount] = useState(ITEMS_PER_PAGE);
  const [loading, setLoading] = useState(false);

  const filtered = filter === 'all' ? portfolioItems : portfolioItems.filter((item) => item.type === filter);

  useEffect(() => {
    setDisplayedCount(ITEMS_PER_PAGE);
  }, [filter]);

  const displayed = filtered.slice(0, displayedCount);
  const hasMore = displayedCount < filtered.length;

  const loadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setDisplayedCount((c) => Math.min(c + ITEMS_PER_PAGE, filtered.length));
      setLoading(false);
    }, 600);
  };

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header lazy-load">
          <span className="section-tag"><i className="fas fa-images" /> Portfolio</span>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">A curated showcase of my creative projects</p>
        </div>
        <div className="portfolio-filters lazy-load">
          <button type="button" className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            <i className="fas fa-th" /> All Work
          </button>
          <button type="button" className={`filter-btn ${filter === 'image' ? 'active' : ''}`} onClick={() => setFilter('image')}>
            <i className="fas fa-image" /> Photography
          </button>
          <button type="button" className={`filter-btn ${filter === 'video' ? 'active' : ''}`} onClick={() => setFilter('video')}>
            <i className="fas fa-video" /> Videos
          </button>
        </div>
        <div className="portfolio-grid">
          {displayed.length === 0 ? (
            <div className="portfolio-empty">
              <div className="portfolio-empty-icon"><i className="fas fa-images" /></div>
              <h3>Portfolio Coming Soon</h3>
              <p>Add items to the portfolio data to see them here.</p>
            </div>
          ) : (
            displayed.map((item, index) => (
              <PortfolioItem key={item.src + index} item={item} index={index} onClick={() => onOpenLightbox(index, displayed)} />
            ))
          )}
        </div>
        {hasMore && (
          <div className="portfolio-load-more">
            <button type="button" className="btn btn-primary btn-load-more" onClick={loadMore} disabled={loading}>
              {loading ? <i className="fas fa-spinner fa-spin" /> : <><i className="fas fa-plus" /> Load More</>}
            </button>
          </div>
        )}
        <div className="portfolio-cta">
          <p>Want to see the complete collection?</p>
          <a href="#contact" className="btn btn-primary">
            <i className="fas fa-folder-open" /> Request Full Portfolio
          </a>
        </div>
      </div>
    </section>
  );
}
