/* ========================================
   OPTIMIZED PORTFOLIO JAVASCRIPT - PERFORMANCE FOCUSED
   ======================================== */

// Performance optimization
const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.innerWidth <= 768;

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-link');

// ========================================
// OPTIMIZED LOADING SCREEN
// ========================================

function initLoadingScreen() {
    // Skip loading screen on mobile or if reduced motion is preferred
    if (isReducedMotion || isMobile) {
        loadingScreen.style.display = 'none';
        document.body.classList.add('loaded');
        return;
    }

    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    
    let progress = 0;
    const duration = 3000; // Reduced to 3 seconds
    const interval = 50; // Update every 50ms
    const increment = (100 / duration) * interval;

    const progressInterval = setInterval(() => {
        progress += increment;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            if (progressFill) progressFill.style.width = '100%';
            if (progressPercent) progressPercent.textContent = '100';
            
            // Hide loading screen
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.classList.add('loaded');
            }, 500);
        } else {
            if (progressFill) progressFill.style.width = progress + '%';
            if (progressPercent) progressPercent.textContent = Math.floor(progress);
        }
    }, interval);

    // Auto-hide after 4 seconds (fallback)
    setTimeout(() => {
        if (!loadingScreen.classList.contains('hidden')) {
            clearInterval(progressInterval);
            loadingScreen.classList.add('hidden');
            document.body.classList.add('loaded');
        }
    }, 4000);
}

// ========================================
// NAVIGATION
// ========================================

function initNavigation() {
    // Scroll-based navbar effects
    let lastScrollY = window.scrollY;
    
    function updateNavbar() {
        const scrollY = window.scrollY;
        
        if (scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollY = scrollY;
    }
    
    // Throttled scroll listener
    window.addEventListener('scroll', throttle(updateNavbar, 16)); // ~60fps
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
                
                // Smooth scroll to target
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active link
                updateActiveLink(link);
            }
        });
    });
    
    // Intersection Observer for active link updates
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-80px 0px -80px 0px'
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                const correspondingLink = document.querySelector(`[href="#${sectionId}"]`);
                
                if (correspondingLink) {
                    updateActiveLink(correspondingLink);
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    function updateActiveLink(activeLink) {
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');
    }
}

// ========================================
// SIMPLE INTERACTIONS
// ========================================

function initInteractions() {
    if (isReducedMotion) return;

    // Simple avatar eye tracking (only on desktop)
    if (!isMobile) {
        initAvatarEyeTracking();
    }

    // Simple hover effects for cards
    const cards = document.querySelectorAll('.stat-card, .skill-category, .project-card, .contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (!isMobile) {
                card.style.transform = 'translateY(-5px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0px)';
        });
    });
}

// ========================================
// SIMPLIFIED AVATAR EYE TRACKING
// ========================================

function initAvatarEyeTracking() {
    const leftEye = document.querySelector('.left-eye .eyeball');
    const rightEye = document.querySelector('.right-eye .eyeball');
    const avatarFace = document.querySelector('.avatar-face');
    
    if (!leftEye || !rightEye || !avatarFace) return;

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', throttle((e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        updateEyePosition();
    }, 32)); // ~30fps for smooth but efficient tracking

    function updateEyePosition() {
        const faceRect = avatarFace.getBoundingClientRect();
        const faceCenterX = faceRect.left + faceRect.width / 2;
        const faceCenterY = faceRect.top + faceRect.height / 2;
        
        const deltaX = mouseX - faceCenterX;
        const deltaY = mouseY - faceCenterY;
        const angle = Math.atan2(deltaY, deltaX);
        
        const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY), 100);
        const maxEyeMovement = 4;
        const eyeMovement = (distance / 100) * maxEyeMovement;
        
        const eyeX = Math.cos(angle) * eyeMovement;
        const eyeY = Math.sin(angle) * eyeMovement;
        
        leftEye.style.transform = `translate(calc(-50% + ${eyeX}px), calc(-50% + ${eyeY}px))`;
        rightEye.style.transform = `translate(calc(-50% + ${eyeX}px), calc(-50% + ${eyeY}px))`;
    }

    // Reset eyes when mouse leaves
    document.addEventListener('mouseleave', () => {
        leftEye.style.transform = 'translate(-50%, -50%)';
        rightEye.style.transform = 'translate(-50%, -50%)';
    });

    // Simple click interaction
    avatarFace.addEventListener('click', () => {
        const speechText = document.querySelector('.speech-text');
        const originalText = speechText.textContent;
        const phrases = ['Hello!', 'Hi there!', 'Hey! 👋', 'Nice to meet you!'];
        const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
        
        speechText.textContent = randomPhrase;
        
        setTimeout(() => {
            speechText.textContent = originalText;
        }, 2000);
    });
}

// ========================================
// SMOOTH ANIMATIONS
// ========================================

function initSmoothAnimations() {
    if (isReducedMotion) return;

    // Simple fade-in animations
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

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.about-card, .stat-card, .skill-category, .project-card, .contact-card');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// ========================================
// SKILL LEVEL ANIMATIONS
// ========================================

function initSkillLevels() {
    if (isReducedMotion) return;
    
    const skillItems = document.querySelectorAll('.skill-item[data-level]');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillItem = entry.target;
                const level = skillItem.getAttribute('data-level');
                const levelFill = skillItem.querySelector('.level-fill');
                const percentageElement = skillItem.querySelector('.level-percentage');
                
                if (levelFill) {
                    setTimeout(() => {
                        levelFill.style.width = `${level}%`;
                        if (percentageElement) {
                            animatePercentage(percentageElement, level);
                        }
                    }, 200);
                }
                
                skillObserver.unobserve(skillItem);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });
    
    skillItems.forEach(skillItem => {
        skillObserver.observe(skillItem);
    });
}

function animatePercentage(element, targetLevel) {
    let currentLevel = 0;
    const increment = targetLevel / 60; // 1 second animation at 60fps
    
    const timer = setInterval(() => {
        currentLevel += increment;
        if (currentLevel >= targetLevel) {
            currentLevel = targetLevel;
            clearInterval(timer);
        }
        element.textContent = Math.round(currentLevel) + '%';
    }, 16);
}

// ========================================
// FORM HANDLING
// ========================================

function initFormHandling() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Format message for WhatsApp
            const whatsappMessage = `Hello Dhruv!%0A%0A*Name:* ${data.name}%0A*Email:* ${data.email}%0A*Subject:* ${data.subject}%0A%0A*Message:*%0A${data.message}`;
            
            // WhatsApp phone number
            const phoneNumber = '917424971431';
            
            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
            
            // Update button state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span>Opening WhatsApp...</span>';
            submitBtn.disabled = true;
            
            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
            
            // Reset button
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Message Sent!</span>';
                submitBtn.style.background = 'var(--success)';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    contactForm.reset();
                }, 2000);
            }, 1000);
        });
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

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

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initLoadingScreen();
    initNavigation();
    initInteractions();
    initSkillLevels();
    initSmoothAnimations();
    initFormHandling();
    
    console.log('🚀 Optimized Portfolio loaded successfully!');
});

// ========================================
// ERROR HANDLING
// ========================================

window.addEventListener('error', (e) => {
    console.error('Portfolio Error:', e.error);
});

// ========================================
// RESIZE HANDLER
// ========================================

window.addEventListener('resize', debounce(() => {
    // Handle responsive adjustments
    const isMobileNow = window.innerWidth <= 768;
    
    if (isMobileNow) {
        // Disable any remaining animations on mobile
        document.querySelectorAll('.stat-card, .skill-category, .project-card, .contact-card').forEach(card => {
            card.style.transform = 'none';
        });
    }
}, 250));