/* =======================================
   LOADER & INITIALIZATION
   ======================================= */
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
        // Trigger initial reveal animations
        document.querySelectorAll('.reveal-text').forEach(el => el.classList.add('active'));
    }, 500);
});

/* =======================================
   HEADER SCROLL & MOBILE MENU
   ======================================= */
const header = document.getElementById('header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    // Sticky Header
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Back to Top Button
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =======================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ======================================= */
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Reveal only once
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

/* =======================================
   TESTIMONIAL CAROUSEL
   ======================================= */
const track = document.getElementById('testimonialTrack');
const slides = Array.from(track.children);
const dotsContainer = document.getElementById('carouselDots');
let currentSlide = 0;

// Create dots
slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
});

const dots = Array.from(dotsContainer.children);

function goToSlide(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
    currentSlide = index;
}

// Auto Slide
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
}, 5000);

/* =======================================
   FAQ ACCORDION
   ======================================= */
const faqItems = document.querySelectorAll('.faq-question');

faqItems.forEach(item => {
    item.addEventListener('click', () => {
        const answer = item.nextElementSibling;
        const isActive = item.classList.contains('active');
        
        // Close all other accordions
        faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
            otherItem.nextElementSibling.style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

/* =======================================
   WHATSAPP AUTOMATION
   ======================================= */
const WHATSAPP_NUMBER = "919876543210"; // Replace with real number (Format: country code + number)

function openWhatsApp(messageText) {
    const encodedText = encodeURIComponent(messageText);
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    window.open(waLink, '_blank');
}

// Form Submission handling
const form = document.getElementById('consultationForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('userName').value;
    const phone = document.getElementById('userPhone').value;
    const problemType = document.getElementById('problemType').value;
    const message = document.getElementById('userMessage').value;
    
    const formattedMessage = `*New Consultation Request*%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Problem Area:* ${problemType}%0A*Message:* ${message}`;
    
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${formattedMessage}`;
    window.open(waLink, '_blank');
    
    // Optional: form.reset();
});

/* =======================================
   HERO PARTICLES GENERATOR
   ======================================= */
function createParticles() {
    const particlesContainer = document.getElementById('particles-js');
    const particleCount = window.innerWidth < 768 ? 20 : 50; // Less on mobile
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = Math.random() > 0.5 ? 'var(--gold)' : '#fff';
        particle.style.borderRadius = '50%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        
        // Randomize floating animation
        const duration = Math.random() * 10 + 5;
        particle.style.animation = `float ${duration}s ease-in-out infinite`;
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles on load
createParticles();