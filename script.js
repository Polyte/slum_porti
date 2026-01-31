/* ===================================
   SLAM RUFF PORTFOLIO - JAVASCRIPT
   =================================== */

// ===================================
// PORTFOLIO CONFIGURATION
// ===================================

// Add your portfolio items here!
// Supported: images (jpg, png, gif, webp) and videos (mp4, webm, mov)
// Paths use encodeURI at runtime for spaces - store filenames as-is
const portfolioItems = [
    // 4x4 & Tyres
    { type: 'image', src: './portfolio/4x4.jpg', title: '4x4 Photography' },
    { type: 'image', src: './portfolio/4x41.jpg', title: '4x4 Portrait' },
    { type: 'image', src: './portfolio/4x42.jpg', title: '4x4 Urban' },
    { type: 'image', src: './portfolio/4x43.jpg', title: '4x4 Shoot' },
    { type: 'image', src: './portfolio/4x4 suv2.jpg', title: '4x4 SUV' },
    { type: 'image', src: './portfolio/4x4 suv33.jpg', title: '4x4 SUV Session' },
    { type: 'image', src: './portfolio/4x4 suv4.jpg', title: '4x4 SUV 4' },
    { type: 'image', src: './portfolio/4x4 Dunlop tyres.jpg', title: '4x4 Dunlop Tyres' },
    { type: 'image', src: './portfolio/4x4 muti brand tyres.jpg', title: '4x4 Multi Brand Tyres' },
    { type: 'image', src: './portfolio/tyre ad.jpg', title: 'Tyre Ad' },
    // Polo
    { type: 'image', src: './portfolio/POLO REP.jpg', title: 'Polo Rep' },
    { type: 'image', src: './portfolio/POLO REP1.jpg', title: 'Polo Rep 1' },
    { type: 'image', src: './portfolio/POLO REP3.jpg', title: 'Polo Rep 3' },
    // Weddings
    { type: 'image', src: './portfolio/wedding.jpg', title: 'Wedding' },
    { type: 'image', src: './portfolio/proposal.jpg', title: 'Proposal' },
    // Brand & Commercial
    { type: 'image', src: './portfolio/1.jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/2.jpg', title: 'Product Shoot' },
    { type: 'image', src: './portfolio/3.jpg', title: 'Music Video' },
    { type: 'image', src: './portfolio/4.jpg', title: 'Commercial' },
    { type: 'image', src: './portfolio/6.jpg', title: 'Brand Shoot' },
    { type: 'image', src: './portfolio/7.jpg', title: 'Commercial 7' },
    { type: 'image', src: './portfolio/8.jpg', title: 'Commercial 8' },
    { type: 'image', src: './portfolio/9.jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/10.jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/11.png', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/12.jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/13.jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/14.jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/15.jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/15 (1).jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/15 (2).jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/15 (3).jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/15 (4).jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/15 (5).jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/16.jpg', title: 'Brand Commercial' },
    { type: 'image', src: './portfolio/20 (1).jpg', title: 'Commercial' },
    { type: 'image', src: './portfolio/20 (2).jpg', title: 'Commercial' },
    { type: 'image', src: './portfolio/20 (3).jpg', title: 'Commercial' },
    { type: 'image', src: './portfolio/20 (4).jpg', title: 'Commercial' },
    // Other
    { type: 'image', src: './portfolio/orpen view ad3.jpg', title: 'Orpen View Ad' },
    { type: 'image', src: './portfolio/plug energy.jpg', title: 'Plug Energy' },
    { type: 'image', src: './portfolio/twc2.jpg', title: 'TWC' },
    { type: 'image', src: './portfolio/PHOTO 1.png', title: 'Photo 1' },
    { type: 'image', src: './portfolio/PHOTO 2.png', title: 'Photo 2' },
    { type: 'image', src: './portfolio/PHOTO 3.png', title: 'Photo 3' },
    { type: 'image', src: './portfolio/Screenshot 2025-03-24 160713.png', title: 'Screenshot' },
];

// ===================================
// INITIALIZATION   
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Critical: Navigation, preloader, portfolio (above-fold)
    initPreloader();
    initNavigation();
    initThemeToggle();
    initPortfolio();
    initLightbox();
    initSmoothScroll();
    initHeroCarousel();
    
    // Defer non-critical for faster perceived load
    requestAnimationFrame(() => {
        initTypingEffect();
        initCountUp();
        initBackToTop();
        initContactForm();
    });
    
    // Custom cursor - defer to idle (low priority)
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => initCustomCursor(), { timeout: 1000 });
    } else {
        setTimeout(initCustomCursor, 100);
    }
    
    initParallax();
    initGlobalLazyLoad();
});

// ===================================
// LAZY LOAD / REVEAL EFFECTS
// ===================================

function initGlobalLazyLoad() {
    const lazyElements = document.querySelectorAll('.section-header, .about-grid, .about-image, .about-content, .services-grid, .service-card, .testimonials-slider, .testimonial-card, .contact-grid, .portfolio-filters');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('lazy-revealed');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    lazyElements.forEach(el => {
        el.classList.add('lazy-load');
        observer.observe(el);
    });
}

function initLazyReveal() {
    const items = document.querySelectorAll('.portfolio-item-lazy');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('lazy-revealed');
            }
        });
    }, { threshold: 0.1 });
    
    items.forEach(el => observer.observe(el));
}

// ===================================
// PARALLAX
// ===================================

function initParallax() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        document.querySelectorAll('.parallax-img').forEach(el => {
            const rect = el.getBoundingClientRect();
            const elementTop = rect.top + scrolled;
            if (rect.top < windowHeight + 200) {
                const speed = 0.12;
                const yPos = (scrolled - elementTop + windowHeight) * speed;
                el.style.transform = `translate3d(0, ${yPos}px, 0)`;
            }
        });
        
        document.querySelectorAll('.portfolio-flip-card').forEach((el, i) => {
            const rect = el.getBoundingClientRect();
            const depth = parseInt(el.dataset.parallax || 0);
            if (rect.top < windowHeight + 100) {
                const offset = (windowHeight - rect.top) * 0.03 * depth;
                el.style.transform = `translate3d(0, ${-offset}px, 0)`;
            }
        });
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });
    
    updateParallax();
}

// ===================================
// HERO VIDEO CAROUSEL
// ===================================

function initHeroCarousel() {
    const slides = document.querySelectorAll('.hero-video-slide');
    if (slides.length < 2) return;
    
    let currentIndex = 0;
    const interval = 8000; // 8 seconds per video
    
    setInterval(() => {
        slides[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % slides.length;
        
        // Lazy-load second video's src when first switching to it
        const nextSlide = slides[currentIndex];
        const iframe = nextSlide.querySelector('iframe[data-src]');
        if (iframe && iframe.dataset.src) {
            iframe.src = iframe.dataset.src;
            iframe.removeAttribute('data-src');
        }
        
        nextSlide.classList.add('active');
    }, interval);
}

// ===================================
// PRELOADER
// ===================================

function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1000);
    });
}

// ===================================
// CUSTOM CURSOR
// ===================================

function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    
    if (!cursor || !follower) return;
    
    // Check if device supports hover
    if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 50);
        });
        
        // Add hover effect to interactive elements
        const hoverElements = document.querySelectorAll('a, button, .portfolio-item');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                follower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                follower.classList.remove('hover');
            });
        });
    }
}

// ===================================
// NAVIGATION
// ===================================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 200;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    });
}

// ===================================
// THEME TOGGLE
// ===================================

function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// ===================================
// TYPING EFFECT
// ===================================

function initTypingEffect() {
    const typedText = document.getElementById('typedText');
    if (!typedText) return;
    
    const phrases = [
        'Photographer',
        'Videographer',
        'Visual Storyteller',
        'Creative Director',
        'Content Creator'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typedText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typedText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500; // Pause before next phrase
        }
        
        setTimeout(type, typeSpeed);
    }
    
    setTimeout(type, 1000);
}

// ===================================
// COUNT UP ANIMATION
// ===================================

function initCountUp() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.getAttribute('data-count'));
                animateCount(target, count);
                observer.unobserve(target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(num => observer.observe(num));
}

function animateCount(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// ===================================
// PORTFOLIO
// ===================================

const PORTFOLIO_ITEMS_PER_PAGE = 6;
let currentFilter = 'all';
let filteredItems = [...portfolioItems];
let displayedCount = 0;

function initPortfolio() {
    loadPortfolio(true);
    initFilters();
    initLoadMore();
}

function loadPortfolio(reset = false) {
    const portfolioGrid = document.getElementById('portfolioGrid');
    const loadMoreContainer = document.getElementById('portfolioLoadMore');
    if (!portfolioGrid) return;
    
    // Filter items based on current filter
    filteredItems = currentFilter === 'all' 
        ? [...portfolioItems] 
        : portfolioItems.filter(item => item.type === currentFilter);
    
    if (reset) {
        displayedCount = 0;
    }
    
    if (filteredItems.length === 0) {
        portfolioGrid.innerHTML = `
            <div class="portfolio-empty">
                <div class="portfolio-empty-icon">
                    <i class="fas fa-images"></i>
                </div>
                <h3>Portfolio Coming Soon</h3>
                <p>Add your images and videos to the <strong>portfolio</strong> folder, then update the <strong>portfolioItems</strong> array in script.js</p>
            </div>
        `;
        if (loadMoreContainer) loadMoreContainer.style.display = 'none';
        return;
    }
    
    if (reset) {
        portfolioGrid.innerHTML = '';
    }
    
    const batchEnd = Math.min(displayedCount + PORTFOLIO_ITEMS_PER_PAGE, filteredItems.length);
    
    for (let i = displayedCount; i < batchEnd; i++) {
        const portfolioItem = createPortfolioItem(filteredItems[i], i);
        portfolioItem.classList.add('portfolio-item-lazy');
        if (!reset) portfolioItem.classList.add('portfolio-item-load-more');
        portfolioGrid.appendChild(portfolioItem);
    }
    
    displayedCount = batchEnd;
    
    if (loadMoreContainer) {
        loadMoreContainer.style.display = displayedCount >= filteredItems.length ? 'none' : 'flex';
    }
    
    initCustomCursor();
    initLazyReveal();
}

function initLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;
    
    loadMoreBtn.addEventListener('click', () => {
        const spinner = loadMoreBtn.querySelector('.load-more-spinner');
        const text = loadMoreBtn.querySelector('.load-more-text');
        
        loadMoreBtn.disabled = true;
        spinner.style.display = 'inline-block';
        text.style.display = 'none';
        
        // Simulate AJAX delay
        setTimeout(() => {
            loadPortfolio(false);
            loadMoreBtn.disabled = false;
            spinner.style.display = 'none';
            text.style.display = 'inline-flex';
        }, 600);
    });
}

function createPortfolioItem(item, index) {
    const div = document.createElement('div');
    div.className = 'portfolio-item portfolio-flip-card';
    div.dataset.index = index;
    div.dataset.type = item.type;
    
    const isVideo = item.type === 'video';
    const encodedSrc = encodeURI(item.src);
    const mediaElement = isVideo 
        ? `<video src="${encodedSrc}" muted loop playsinline preload="metadata"></video>`
        : `<img src="${encodedSrc}" alt="${item.title || 'Portfolio item'}" loading="lazy" decoding="async" onload="this.style.opacity=1">`;
    
    const title = item.title || `${isVideo ? 'Video' : 'Image'} ${index + 1}`;
    const typeIcon = isVideo ? 'fa-video' : 'fa-image';
    const typeLabel = isVideo ? 'Video' : 'Photo';
    
    div.innerHTML = `
        <div class="portfolio-flip-inner">
            <div class="portfolio-flip-front">
                ${mediaElement}
            </div>
            <div class="portfolio-flip-back">
                <div class="portfolio-item-info">
                    <h3 class="portfolio-item-title">${title}</h3>
                    <p class="portfolio-item-type"><i class="fas ${typeIcon}"></i> ${typeLabel}</p>
                    <button class="portfolio-action-btn view-btn" aria-label="View">
                        <i class="fas fa-expand"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Video hover preview
    if (isVideo) {
        const video = div.querySelector('video');
        div.addEventListener('mouseenter', () => {
            video.play().catch(() => {});
        });
        div.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    }
    
    // Click to open lightbox
    div.addEventListener('click', () => openLightbox(index));
    
    return div;
}

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentFilter = btn.dataset.filter;
            loadPortfolio(true);
        });
    });
}

// ===================================
// LIGHTBOX
// ===================================

let currentLightboxIndex = 0;

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => navigateLightbox(-1));
    nextBtn.addEventListener('click', () => navigateLightbox(1));
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });
}

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const mediaContainer = document.getElementById('lightboxMedia');
    
    // Stop any playing videos
    const video = mediaContainer.querySelector('video');
    if (video) video.pause();
    
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    if (filteredItems.length === 0) return;
    
    // Stop current video if playing
    const currentVideo = document.querySelector('#lightboxMedia video');
    if (currentVideo) currentVideo.pause();
    
    currentLightboxIndex = (currentLightboxIndex + direction + filteredItems.length) % filteredItems.length;
    updateLightboxContent();
}

function updateLightboxContent() {
    const mediaContainer = document.getElementById('lightboxMedia');
    const infoContainer = document.getElementById('lightboxInfo');
    
    const item = filteredItems[currentLightboxIndex];
    if (!item) return;
    
    const isVideo = item.type === 'video';
    const title = item.title || `${isVideo ? 'Video' : 'Image'} ${currentLightboxIndex + 1}`;
    const encodedSrc = encodeURI(item.src);
    
    if (isVideo) {
        mediaContainer.innerHTML = `<video src="${encodedSrc}" controls autoplay style="max-width: 100%; max-height: 80vh; border-radius: 12px;"></video>`;
    } else {
        mediaContainer.innerHTML = `<img src="${encodedSrc}" alt="${title}" style="max-width: 100%; max-height: 80vh; border-radius: 12px;">`;
    }
    
    infoContainer.innerHTML = `
        <h3>${title}</h3>
        <p>${currentLightboxIndex + 1} of ${filteredItems.length}</p>
    `;
}

// ===================================
// BACK TO TOP
// ===================================

function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// SMOOTH SCROLL
// ===================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.section-header, .about-image, .about-content, .service-card, .testimonial-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===================================
// CONTACT FORM
// ===================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send this to a server
        console.log('Form submitted:', data);
        
        // Show success message
        alert('Thank you for your message! I\'ll get back to you soon.');
        form.reset();
    });
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
