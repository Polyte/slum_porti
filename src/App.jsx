import { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Clients from './components/Clients';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import SkillsMarquee from './components/SkillsMarquee';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import BackToTop from './components/BackToTop';
import FloatingBird from './components/FloatingBird';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [lightbox, setLightbox] = useState({ open: false, index: 0, items: [] });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const openLightbox = (index, items) => {
    setLightbox({ open: true, index, items });
  };

  const closeLightbox = () => setLightbox((l) => ({ ...l, open: false }));

  const navigateLightbox = (dir) => {
    const { index, items } = lightbox;
    const next = (index + dir + items.length) % items.length;
    setLightbox((l) => ({ ...l, index: next }));
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('lazy-revealed')),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.lazy-load').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let ticking = false;
    function updateParallax() {
      const scrolled = window.pageYOffset;
      const windowHeight = window.innerHeight;
      document.querySelectorAll('.parallax-img').forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elementTop = rect.top + scrolled;
        if (rect.top < windowHeight + 200) {
          const speed = 0.12;
          const yPos = (scrolled - elementTop + windowHeight) * speed;
          el.style.transform = `translate3d(0, ${yPos}px, 0)`;
        }
      });
      ticking = false;
    }
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentItem = lightbox.items[lightbox.index];

  return (
    <>
      <Preloader />
      <Navbar theme={theme} onThemeToggle={toggleTheme} />
      <Hero />
      <About />
      <Services />
      <Portfolio onOpenLightbox={openLightbox} />
      <Clients />
      <Testimonials />
      <Contact />
      <SkillsMarquee />
      <Footer />
      <FloatingBird />
      <BackToTop />
      <Lightbox
        isOpen={lightbox.open}
        item={currentItem}
        index={lightbox.index}
        total={lightbox.items.length}
        onClose={closeLightbox}
        onPrev={() => navigateLightbox(-1)}
        onNext={() => navigateLightbox(1)}
      />
    </>
  );
}

export default App;
