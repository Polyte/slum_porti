import { useState, useEffect, useRef } from 'react';
import { socialLinks, heroVideos } from '../data/siteData';

const TYPING_PHRASES = ['Photographer', 'Videographer', 'Visual Storyteller', 'Creative Director', 'Content Creator'];

export default function Hero() {
  const [videoIndex, setVideoIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [statsVisible, setStatsVisible] = useState(false);
  const phraseRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => setVideoIndex((i) => (i + 1) % heroVideos.length), 8000);
    return () => clearInterval(timer);
  }, []);

  const stateRef = useRef({ phraseIdx: 0, charIdx: 0, deleting: false });
  useEffect(() => {
    const tick = () => {
      const s = stateRef.current;
      const phrase = TYPING_PHRASES[s.phraseIdx];
      if (s.deleting) {
        s.charIdx--;
        if (s.charIdx < 0) {
          s.deleting = false;
          s.phraseIdx = (s.phraseIdx + 1) % TYPING_PHRASES.length;
          s.charIdx = 0;
        }
        setTypedText(phrase.slice(0, s.charIdx));
      } else {
        s.charIdx++;
        if (s.charIdx > phrase.length) {
          s.deleting = true;
          s.charIdx = phrase.length;
        } else {
          setTypedText(phrase.slice(0, s.charIdx));
        }
      }
    };
    const timer = setInterval(tick, 150);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setStatsVisible(true), { threshold: 0.5 });
    const el = document.querySelector('.hero-stats');
    if (el) observer.observe(el);
    return () => el && observer.unobserve(el);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="hero-video-bg">
          {heroVideos.map((src, i) => (
            <div key={i} className={`hero-video-slide ${i === videoIndex ? 'active' : ''}`}>
              <iframe src={src} allow="autoplay; fullscreen" allowFullScreen title={`Video ${i + 1}`} />
            </div>
          ))}
        </div>
        <div className="hero-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
          <div className="shape shape-4" />
        </div>
      </div>
      <div className="hero-content">
        <div className="hero-badge"><i className="fas fa-video" /> Visual Storyteller</div>
        <h1 className="hero-title">
          <span className="title-line">Welcome to</span>
          <span className="title-name">SLAM RUFF</span>
        </h1>
        <p className="hero-subtitle">
          <span className="typed-text">{typedText || ''}</span>
          <span className="typed-cursor">|</span>
        </p>
        <p className="hero-description">Creating cinematic experiences that captivate and inspire.</p>
        <div className="hero-buttons">
          <a href="#portfolio" className="btn btn-primary"><i className="fas fa-play-circle" /> View My Work</a>
          <a href="#contact" className="btn btn-outline"><i className="fas fa-paper-plane" /> Start a Project</a>
        </div>
        <div className="hero-stats">
          <div className="stat-item"><span className="stat-number">{statsVisible ? '150' : '0'}+</span><span className="stat-label">Projects</span></div>
          <div className="stat-item"><span className="stat-number">{statsVisible ? '80' : '0'}+</span><span className="stat-label">Clients</span></div>
          <div className="stat-item"><span className="stat-number">{statsVisible ? '8' : '0'}+</span><span className="stat-label">Years</span></div>
        </div>
      </div>
      <a href="#about" className="hero-scroll scroll-indicator"><span className="scroll-text">Explore</span><i className="fas fa-chevron-down" /></a>
      <div className="hero-social">
        <a href={socialLinks.instagram} className="social-link" aria-label="Instagram" target="_blank" rel="noopener"><i className="fab fa-instagram" /></a>
        <a href={socialLinks.youtube} className="social-link" aria-label="YouTube" target="_blank" rel="noopener"><i className="fab fa-youtube" /></a>
        <a href={socialLinks.tiktok} className="social-link" aria-label="TikTok" target="_blank" rel="noopener"><i className="fab fa-tiktok" /></a>
        <a href={socialLinks.behance} className="social-link" aria-label="Behance" target="_blank" rel="noopener"><i className="fab fa-behance" /></a>
      </div>
    </section>
  );
}
