import { useEffect } from 'react';

export default function Lightbox({ isOpen, item, index, total, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKey);
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  const isVideo = item?.type === 'video';
  const src = item ? encodeURI(item.src) : '';
  const title = item?.title || 'Portfolio item';

  return (
    <div className="lightbox active" onClick={(e) => e.target.className.includes('lightbox') && onClose()}>
      <div className="lightbox-content">
        <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close">
          <i className="fas fa-times" />
        </button>
        <button type="button" className="lightbox-prev" onClick={onPrev} aria-label="Previous">
          <i className="fas fa-chevron-left" />
        </button>
        <button type="button" className="lightbox-next" onClick={onNext} aria-label="Next">
          <i className="fas fa-chevron-right" />
        </button>
        <div className="lightbox-media" id="lightboxMedia">
          {isVideo ? (
            <video src={src} controls autoPlay style={{ maxWidth: '100%', maxHeight: '80vh', borderRadius: '12px' }} />
          ) : (
            <img src={src} alt={title} style={{ maxWidth: '100%', maxHeight: '80vh', borderRadius: '12px' }} />
          )}
        </div>
        <div className="lightbox-info">
          <h3>{title}</h3>
          <p>{index + 1} of {total}</p>
        </div>
      </div>
    </div>
  );
}
