import { useState, useEffect } from 'react';

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const hide = () => setTimeout(() => setHidden(true), 400);
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide);
    return () => window.removeEventListener('load', hide);
  }, []);

  if (hidden) return null;

  return (
    <div className="preloader">
      <div className="loader">
        <span className="loader-text">SLAM RUFF loading.....</span>
        <div className="loader-bar" />
      </div>
    </div>
  );
}
