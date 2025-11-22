// ============================================
// MOBILE MENU TOGGLE
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ============================================
// HERO BACKGROUND SLIDER
// ============================================
const posterSlides = document.querySelectorAll('.poster-slide');
let currentSlide = 0;

function rotateSlides() {
    if (posterSlides.length === 0) return;
    
    posterSlides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % posterSlides.length;
    posterSlides[currentSlide].classList.add('active');
}

// Rotate slides every 5 seconds
if (posterSlides.length > 0) {
    setInterval(rotateSlides, 5000);
}

// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// MOVIE CARDS INTERACTIVE EFFECTS
// ============================================
const movieCards = document.querySelectorAll('.movie-card');

movieCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    card.addEventListener('click', function() {
        const movieName = this.getAttribute('data-movie');
        alert(`Booking ${movieName} tickets... Coming soon!`);
    });
});

// ============================================
// SCROLL ANIMATIONS
// ============================================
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

// Observe all cards and sections
const animatedElements = document.querySelectorAll(
    '.problem-card, .solution-card, .ai-feature-card, .journey-step, .workflow-step, .feature-showcase-card, .testimonial-card'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// AI FEATURE CARDS HOVER EFFECTS
// ============================================
const aiFeatureCards = document.querySelectorAll('.ai-feature-card');

aiFeatureCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.6)';
    } else {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.4)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// BUTTON CLICK EFFECTS
// ============================================
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ============================================
// TESTIMONIALS CAROUSEL (Optional Enhancement)
// ============================================
let testimonialIndex = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function highlightTestimonial() {
    testimonialCards.forEach((card, index) => {
        if (index === testimonialIndex) {
            card.style.transform = 'scale(1.05)';
            card.style.boxShadow = '0 8px 32px rgba(25, 118, 210, 0.5)';
        } else {
            card.style.transform = 'scale(1)';
            card.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.4)';
        }
    });
    
    testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
}

// Auto-rotate testimonials every 4 seconds
if (testimonialCards.length > 0) {
    setInterval(highlightTestimonial, 4000);
}

// ============================================
// FORM VALIDATION (for future booking forms)
// ============================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ============================================
// LAZY LOADING FOR IMAGES (if using real images)
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🎬 Welcome to Seamless Cinema! 🎬', 'color: #42a5f5; font-size: 20px; font-weight: bold;');
console.log('%cYour Ultimate Movie Ticketing Experience', 'color: #ffd700; font-size: 14px;');

