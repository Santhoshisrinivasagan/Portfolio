// ===== Mobile Navigation =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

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

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add animation classes to elements
document.addEventListener('DOMContentLoaded', () => {
    // Hero section animations - make visible immediately
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroTitle) {
        heroTitle.classList.add('fade-in', 'visible');
        heroTitle.style.opacity = '1';
        heroTitle.style.transform = 'translateY(0)';
    }
    if (heroDescription) {
        heroDescription.classList.add('fade-in', 'visible');
        heroDescription.style.opacity = '1';
        heroDescription.style.transform = 'translateY(0)';
    }
    if (heroButtons) {
        heroButtons.classList.add('fade-in', 'visible');
        heroButtons.style.opacity = '1';
        heroButtons.style.transform = 'translateY(0)';
    }
    if (heroImage) {
        heroImage.classList.add('slide-in-right', 'visible');
        heroImage.style.opacity = '1';
        heroImage.style.transform = 'translateX(0)';
    }
    
    // About section
    const aboutCards = document.querySelectorAll('.about-card');
    aboutCards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.classList.add('fade-in');
        item.style.animationDelay = `${index * 0.2}s`;
        observer.observe(item);
    });
    
    // Project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.classList.add('scale-in');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Skill badges
    const skillBadges = document.querySelectorAll('.skill-badge');
    skillBadges.forEach((badge, index) => {
        badge.classList.add('fade-in');
        badge.style.animationDelay = `${index * 0.05}s`;
        observer.observe(badge);
    });
    
    // Education cards
    const educationCards = document.querySelectorAll('.education-card');
    educationCards.forEach((card, index) => {
        card.classList.add('slide-in-left');
        card.style.animationDelay = `${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Contact section
    const contactInfo = document.querySelector('.contact-info');
    const contactForm = document.querySelector('.contact-form');
    
    if (contactInfo) {
        contactInfo.classList.add('slide-in-left');
        observer.observe(contactInfo);
    }
    
    if (contactForm) {
        contactForm.classList.add('slide-in-right');
        observer.observe(contactForm);
    }
});

// ===== Navbar Scroll Effect =====
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(25px)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
        navbar.style.backdropFilter = 'blur(20px)';
    }
    
    lastScrollTop = scrollTop;
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
});

// ===== Form Submission =====
const form = document.querySelector('.form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;
        
        // Here you would normally send the data to a server
        // For now, we'll just show a success message
        alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
        
        // Reset form
        form.reset();
    });
}

// ===== Project View Buttons =====
const viewProjectButtons = document.querySelectorAll('.view-project');
viewProjectButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Create a modal or navigate to project details
        const projectTitle = button.closest('.project-overlay').querySelector('h3').textContent;
        alert(`Opening ${projectTitle} details...`);
        // In a real implementation, this would open a modal or navigate to a project page
    });
});

// ===== Typing Animation for Hero Title =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Apply typing animation to greeting when page loads
window.addEventListener('load', () => {
    const greeting = document.querySelector('.greeting');
    if (greeting) {
        const originalText = greeting.textContent;
        setTimeout(() => {
            typeWriter(greeting, originalText, 80);
        }, 500);
    }
});

// ===== Parallax Effect for Hero Section =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent && heroImage) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===== Cursor Glow Effect =====
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
cursorGlow.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
    mix-blend-mode: screen;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX - 10 + 'px';
    cursorGlow.style.top = e.clientY - 10 + 'px';
});

document.addEventListener('mousedown', () => {
    cursorGlow.style.transform = 'scale(0.8)';
});

document.addEventListener('mouseup', () => {
    cursorGlow.style.transform = 'scale(1)';
});

// ===== Add hover effect to interactive elements =====
const interactiveElements = document.querySelectorAll('button, a, .skill-badge, .about-card, .project-card, .education-card');
interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursorGlow.style.transform = 'scale(1.5)';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(240, 147, 251, 0.5) 0%, transparent 70%)';
    });
    
    element.addEventListener('mouseleave', () => {
        cursorGlow.style.transform = 'scale(1)';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%)';
    });
});

// ===== Download Resume Button =====
function createDownloadButton() {
    const downloadBtn = document.createElement('button');
    downloadBtn.className = 'download-resume-btn';
    downloadBtn.innerHTML = `
        <i class="fas fa-download"></i>
        <span>Download Resume</span>
    `;
    downloadBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50px;
        padding: 15px 25px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        cursor: pointer;
        z-index: 1000;
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        transition: all 0.3s ease;
    `;
    
    downloadBtn.addEventListener('mouseenter', () => {
        downloadBtn.style.transform = 'translateY(-5px)';
        downloadBtn.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.4)';
    });
    
    downloadBtn.addEventListener('mouseleave', () => {
        downloadBtn.style.transform = 'translateY(0)';
        downloadBtn.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
    });
    
    downloadBtn.addEventListener('click', () => {
        // Create a sample resume download
        alert('Resume download would start here. Add your resume PDF file to enable this feature.');
        // In a real implementation, this would trigger a file download
    });
    
    document.body.appendChild(downloadBtn);
}

// Initialize download button
createDownloadButton();

// ===== Particle Effect =====
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1;
        opacity: 0;
    `;
    
    document.body.appendChild(particle);
    
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * window.innerHeight;
    const duration = Math.random() * 3000 + 2000;
    
    particle.style.left = startX + 'px';
    particle.style.top = startY + 'px';
    
    // Animate particle
    particle.animate([
        { 
            transform: 'translate(0, 0) scale(0)', 
            opacity: 0 
        },
        { 
            transform: 'translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(1)', 
            opacity: 0.8,
            offset: 0.1
        },
        { 
            transform: 'translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) scale(0)', 
            opacity: 0 
        }
    ], {
        duration: duration,
        easing: 'ease-out'
    }).onfinish = () => particle.remove();
}

// Create particles periodically
setInterval(createParticle, 500);

// ===== Performance Optimization =====
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll-based animations here
    });
});

// ===== Lazy Loading for Images =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Here you would load the actual image
                // img.src = img.dataset.src;
                observer.unobserve(img);
            }
        });
    });
    
    // Observe all placeholder images
    document.querySelectorAll('.image-placeholder').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== Console Welcome Message =====
console.log('%c🎨 Welcome to Santhoshi\'s Portfolio! 🚀', 'font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 10px; border-radius: 5px;');
console.log('%cBuilt with passion and creativity ✨', 'font-size: 14px; color: #667eea;');
