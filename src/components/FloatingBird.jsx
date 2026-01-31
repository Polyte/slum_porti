import { contactInfo } from '../data/siteData';

const WHATSAPP_URL = `https://wa.me/${contactInfo.phoneLink.replace(/\D/g, '')}`;

export default function FloatingBird() {
  const handleClick = () => {
    window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      type="button"
      className="floating-bird"
      onClick={handleClick}
      aria-label="Chat with Slum Ralph on WhatsApp"
      title="Chat with Slum Ralph on WhatsApp"
    >
      <i className="fas fa-dove bird-icon" />
      <span className="bird-tooltip">Chat on WhatsApp</span>
    </button>
  );
}
