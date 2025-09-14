/* ========================================
   MODERN PORTFOLIO JAVASCRIPT - 3D INTERACTIONS
   ======================================== */

// Performance optimization
const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Performance mode detection
let isLowEndDevice = false;
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    isLowEndDevice = true;
}

// Check for low-end device indicators
if (navigator.deviceMemory && navigator.deviceMemory < 4) {
    isLowEndDevice = true;
}

// Performance mode toggle
function togglePerformanceMode() {
    const performanceMode = localStorage.getItem('performanceMode') === 'high';
    if (performanceMode) {
        // Disable heavy effects
        document.body.classList.add('performance-mode');
        console.log('🚀 High performance mode enabled');
    } else {
        // Enable all effects
        document.body.classList.remove('performance-mode');
        console.log('🎨 Full effects mode enabled');
    }
}

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// ========================================
// ENHANCED LOADING SCREEN
// ========================================

function initLoadingScreen() {
    console.log('Loading screen initializing...');
    
    // Skip loading screen if reduced motion is preferred
    if (isReducedMotion) {
        console.log('Reduced motion detected, skipping loading screen');
        loadingScreen.style.display = 'none';
        document.body.style.overflow = 'auto';
        return;
    }

    // Ensure loading screen is visible
    loadingScreen.style.display = 'flex';
    loadingScreen.style.opacity = '1';
    loadingScreen.style.visibility = 'visible';
    loadingScreen.style.zIndex = '9999';
    
    // Initialize cubic loading animation
    initCubicLoadingAnimation();
    
    // Add click handler to hide loading screen (for testing)
    loadingScreen.addEventListener('click', () => {
        console.log('Loading screen clicked, hiding...');
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = 'auto';
        document.body.style.position = 'static';
        document.body.style.height = 'auto';
        document.body.style.width = 'auto';
        document.body.classList.add('loaded');
    });
    
    // Set body overflow to hidden initially
    document.body.style.overflow = 'hidden';

    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    
    console.log('Progress elements found:', { progressFill, progressPercent });
    
    let progress = 0;
    const duration = 5000; // 5 seconds
    const interval = 30; // Update every 30ms for smoother animation
    const increment = (100 / duration) * interval;

    // Smooth progress animation
    const progressInterval = setInterval(() => {
        progress += increment;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            // Complete loading
            if (progressFill) progressFill.style.width = '100%';
            if (progressPercent) progressPercent.textContent = '100';
            
            console.log('Loading complete, hiding screen...');
            
            // Add completion effect to cubes
            addCubicCompletionEffect();
            
            // Hide loading screen after a brief delay
            setTimeout(() => {
                console.log('Adding hidden class to loading screen...');
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = 'auto';
                document.body.style.position = 'static';
                document.body.style.height = 'auto';
                document.body.style.width = 'auto';
                document.body.classList.add('loaded');
                console.log('Loading screen hidden, classes:', loadingScreen.className);
            }, 800);
        } else {
            // Update progress
            if (progressFill) progressFill.style.width = progress + '%';
            if (progressPercent) progressPercent.textContent = Math.floor(progress);
            
            // Update cubic animation based on progress
            updateCubicProgress(progress);
        }
    }, interval);

    // Auto-hide after 6 seconds (fallback)
    setTimeout(() => {
        if (!loadingScreen.classList.contains('hidden')) {
            console.log('Fallback: Force hiding loading screen');
            clearInterval(progressInterval);
            loadingScreen.classList.add('hidden');
            document.body.style.overflow = 'auto';
            document.body.style.position = 'static';
            document.body.style.height = 'auto';
            document.body.style.width = 'auto';
            document.body.classList.add('loaded');
        }
    }, 6000);
}

// Initialize cubic loading animation
function initCubicLoadingAnimation() {
    const cubes = document.querySelectorAll('.cube');
    const loadingText = document.querySelector('.loading-text');
    
    // Add random rotation variations to each cube
    cubes.forEach((cube, index) => {
        const randomDelay = Math.random() * 2;
        cube.style.animationDelay = `-${randomDelay}s`;
        
        // Add hover effect
        cube.addEventListener('mouseenter', () => {
            cube.style.animationPlayState = 'paused';
            cube.style.transform += ' scale(1.2)';
        });
        
        cube.addEventListener('mouseleave', () => {
            cube.style.animationPlayState = 'running';
            cube.style.transform = cube.style.transform.replace(' scale(1.2)', '');
        });
    });
    
    // Add dynamic text changes
    const loadingMessages = [
        'Loading...',
        'Initializing...',
        'Preparing...',
        'Almost ready...',
        'Finalizing...'
    ];
    
    let messageIndex = 0;
    const textInterval = setInterval(() => {
        if (loadingText) {
            loadingText.textContent = loadingMessages[messageIndex];
            messageIndex = (messageIndex + 1) % loadingMessages.length;
        }
    }, 1000);
    
    // Clear interval when loading completes
    setTimeout(() => clearInterval(textInterval), 5000);
}

// Update cubic animation based on progress
function updateCubicProgress(progress) {
    const cubes = document.querySelectorAll('.cube');
    const container = document.querySelector('.cube-container');
    
    // Scale animation based on progress
    const scale = 0.8 + (progress / 100) * 0.4; // Scale from 0.8 to 1.2
    if (container) {
        container.style.transform = `scale(${scale})`;
    }
    
    // Change colors based on progress
    const hue = (progress / 100) * 360;
    cubes.forEach((cube, index) => {
        const faces = cube.querySelectorAll('.face');
        faces.forEach(face => {
            face.style.filter = `hue-rotate(${hue + (index * 60)}deg) brightness(${0.8 + (progress / 100) * 0.4})`;
        });
    });
}

// Add completion effect to cubes
function addCubicCompletionEffect() {
    const cubes = document.querySelectorAll('.cube');
    const container = document.querySelector('.cube-container');
    
    // Add explosion effect
    if (container) {
        container.style.animation = 'cubicExplosion 0.8s ease-out forwards';
    }
    
    cubes.forEach((cube, index) => {
        cube.style.animation = `cubicComplete 0.6s ease-out ${index * 0.1}s forwards`;
    });
}

// ========================================
// NAVIGATION
// ========================================

// ========================================
// NAVIGATION (REMOVED - Using init3DNavigation instead)
// ========================================

// ========================================
// 3D INTERACTIONS
// ========================================

function init3DInteractions() {
    if (isReducedMotion) return;

    // Initialize avatar eye tracking
    initAvatarEyeTracking();

    // 3D tilt effect for cards
    const cards = document.querySelectorAll('.stat-card, .skill-category, .project-card, .contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });

    // 3D hero title interaction
    const titleLines = document.querySelectorAll('.title-line');
    
    titleLines.forEach((line, index) => {
        line.addEventListener('mousemove', (e) => {
            const rect = line.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            line.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        line.addEventListener('mouseleave', () => {
            line.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });

    // 3D hero image interaction
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage) {
        heroImage.addEventListener('mousemove', (e) => {
            const rect = heroImage.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            heroImage.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        
        heroImage.addEventListener('mouseleave', () => {
            heroImage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    }
}

// ========================================
// SMOOTH ANIMATIONS
// ========================================

function initSmoothAnimations() {
    if (isReducedMotion) return;

    // Intersection Observer for fade-in animations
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
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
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
            
            // WhatsApp phone number (with country code)
            const phoneNumber = '917424971431';
            
            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
            
            // Update button state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span>Opening WhatsApp...</span>';
            submitBtn.disabled = true;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            // Reset button after a short delay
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
// PERFORMANCE OPTIMIZATIONS
// ========================================

function initPerformanceOptimizations() {
    // Enable hardware acceleration for 144fps
    document.body.style.transform = 'translateZ(0)';
    document.body.style.willChange = 'transform';
    
    // Optimize for high refresh rate displays
    const canvas = document.querySelector('canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
    }
    
    // 144fps scroll optimization
    let ticking = false;
    let lastScrollTime = 0;
    const targetFPS = 144;
    const frameTime = 1000 / targetFPS;
    
    function updateOnScroll() {
        const now = performance.now();
        if (now - lastScrollTime >= frameTime) {
            // High-frequency scroll animations here
            lastScrollTime = now;
        }
        ticking = false;
    }
    
    window.addEventListener('scroll', throttle(() => {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }, 7)); // ~144fps

    // Preload critical images
    const criticalImages = [
        'https://ui-avatars.com/api/?name=Dhruv+Kumar&size=400&background=6366f1&color=ffffff&font-size=0.4'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });

    // Lazy load non-critical elements
    const lazyElements = document.querySelectorAll('[data-lazy]');
    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                element.src = element.dataset.lazy;
                element.classList.remove('lazy');
                lazyObserver.unobserve(element);
            }
        });
    });

    lazyElements.forEach(el => lazyObserver.observe(el));
    
    // Optimize 3D transforms for 144fps
    const style = document.createElement('style');
    style.textContent = `
        * {
            will-change: transform;
        }
        .floating-3d-shapes,
        .particles-3d,
        .tech-icon,
        .contact-card-3d,
        .form-group-3d {
            will-change: transform;
        }
    `;
    document.head.appendChild(style);
    
    // Simplified performance monitoring (less resource intensive)
    let frameCount = 0;
    let lastTime = performance.now();
    const fpsValue = document.getElementById('fps-value');
    const performanceFill = document.getElementById('performance-fill');
    
    function measureFPS() {
        frameCount++;
        const currentTime = performance.now();
        
        // Check every 2 seconds instead of 1 second for better performance
        if (currentTime - lastTime >= 2000) {
            const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
            
            // Update visual indicator
            if (fpsValue) {
                fpsValue.textContent = fps;
            }
            
            // Update performance bar
            if (performanceFill) {
                const percentage = Math.min((fps / 144) * 100, 100);
                performanceFill.style.width = `${percentage}%`;
                
                // Color code based on performance
                performanceFill.className = 'performance-fill';
                if (fps >= 120) {
                    performanceFill.classList.add('excellent');
                } else if (fps >= 60) {
                    performanceFill.classList.add('good');
                } else {
                    performanceFill.classList.add('poor');
                }
            }
            
            frameCount = 0;
            lastTime = currentTime;
        }
        
        requestAnimationFrame(measureFPS);
    }
    
    // Start FPS monitoring
    requestAnimationFrame(measureFPS);
    
    // Performance mode automatically enabled for maximum smoothness
    document.body.classList.add('performance-mode');
}

// ========================================
// CURSOR EFFECTS (Optional - can be disabled)
// ========================================

// ========================================
// CURSOR EFFECTS (REMOVED - Not being used)
// ========================================

// ========================================
// AVATAR EYE TRACKING
// ========================================

function initAvatarEyeTracking() {
    const leftEye = document.querySelector('.left-eye .eyeball');
    const rightEye = document.querySelector('.right-eye .eyeball');
    const avatarFace = document.querySelector('.avatar-face');
    
    if (!leftEye || !rightEye || !avatarFace) return;

    // Throttle mouse move for better performance
    let mouseX = 0;
    let mouseY = 0;
    let isTracking = false;

    document.addEventListener('mousemove', throttle((e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (!isTracking) {
            isTracking = true;
            requestAnimationFrame(updateEyePosition);
        }
    }, 7)); // ~144fps

    function updateEyePosition() {
        const faceRect = avatarFace.getBoundingClientRect();
        const faceCenterX = faceRect.left + faceRect.width / 2;
        const faceCenterY = faceRect.top + faceRect.height / 2;
        
        // Calculate angle from face center to mouse
        const deltaX = mouseX - faceCenterX;
        const deltaY = mouseY - faceCenterY;
        const angle = Math.atan2(deltaY, deltaX);
        
        // Calculate distance (limit eye movement)
        const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY), 100);
        const maxEyeMovement = 4; // Maximum pixels the eye can move
        const eyeMovement = (distance / 100) * maxEyeMovement;
        
        // Calculate new eye position
        const eyeX = Math.cos(angle) * eyeMovement;
        const eyeY = Math.sin(angle) * eyeMovement;
        
        // Apply transform to both eyes
        leftEye.style.transform = `translate(calc(-50% + ${eyeX}px), calc(-50% + ${eyeY}px))`;
        rightEye.style.transform = `translate(calc(-50% + ${eyeX}px), calc(-50% + ${eyeY}px))`;
        
        isTracking = false;
    }

    // Reset eyes to center when mouse leaves the page
    document.addEventListener('mouseleave', () => {
        leftEye.style.transform = 'translate(-50%, -50%)';
        rightEye.style.transform = 'translate(-50%, -50%)';
    });

    // Add click interaction with personality
    avatarFace.addEventListener('click', () => {
        // Animate eyes closing and opening
        leftEye.style.transform = 'translate(-50%, -50%) scaleY(0.1)';
        rightEye.style.transform = 'translate(-50%, -50%) scaleY(0.1)';
        
        // Add a wink effect
        setTimeout(() => {
            leftEye.style.transform = 'translate(-50%, -50%) scaleY(1)';
            rightEye.style.transform = 'translate(-50%, -50%) scaleY(0.1)';
        }, 100);
        
        setTimeout(() => {
            leftEye.style.transform = 'translate(-50%, -50%) scaleY(1)';
            rightEye.style.transform = 'translate(-50%, -50%) scaleY(1)';
        }, 300);
        
        // Change speech text temporarily
        const speechText = document.querySelector('.speech-text');
        const originalText = speechText.textContent;
        const devPhrases = ['console.log("Hi!")', 'git commit -m "Hello"', 'npm start', 'Hello World!', 'Code is poetry'];
        const randomPhrase = devPhrases[Math.floor(Math.random() * devPhrases.length)];
        
        speechText.textContent = randomPhrase;
        speechText.style.color = '#f59e0b';
        
        setTimeout(() => {
            speechText.textContent = originalText;
            speechText.style.color = '#10b981';
        }, 2000);
    });

    // Add hover personality
    avatarFace.addEventListener('mouseenter', () => {
        // Eyes get bigger and more alert
        leftEye.style.transform = 'translate(-50%, -50%) scale(1.1)';
        rightEye.style.transform = 'translate(-50%, -50%) scale(1.1)';
        
        // Change speech to something more excited
        const speechText = document.querySelector('.speech-text');
        speechText.textContent = 'Hello! 👨‍💻';
        speechText.style.color = '#06b6d4';
    });
    
    avatarFace.addEventListener('mouseleave', () => {
        // Reset eyes
        leftEye.style.transform = 'translate(-50%, -50%) scale(1)';
        rightEye.style.transform = 'translate(-50%, -50%) scale(1)';
        
        // Reset speech
        const speechText = document.querySelector('.speech-text');
        speechText.textContent = 'Hello!';
        speechText.style.color = '#10b981';
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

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

// Throttle function for scroll events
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

// ========================================
// 3D NAVIGATION SYSTEM
// ========================================

function init3DNavigation() {
    if (isReducedMotion) return;
    
    const navbar = document.getElementById('navbar');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const logoLink = document.querySelector('.logo-link');
    
    // Scroll-based navbar effects
    let lastScrollY = window.scrollY;
    let ticking = false;
    
    function updateNavbar() {
        const scrollY = window.scrollY;
        
        if (scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Parallax effect for navbar
        const parallaxAmount = scrollY * 0.5;
        navbar.style.transform = `translateZ(${Math.min(parallaxAmount, 20)}px)`;
        
        lastScrollY = scrollY;
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // 3D hamburger animation
            const hamburger = navToggle.querySelector('.hamburger-3d');
            if (navMenu.classList.contains('active')) {
                hamburger.style.transform = 'translateZ(8px) rotateX(180deg)';
            } else {
                hamburger.style.transform = 'translateZ(4px) rotateX(0deg)';
            }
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
        
        // Add hover effects
        link.addEventListener('mouseenter', () => {
            if (!link.classList.contains('active')) {
                link.style.transform = 'translateZ(6px) scale(1.08)';
            }
        });
        
        link.addEventListener('mouseleave', () => {
            if (!link.classList.contains('active')) {
                link.style.transform = 'translateZ(0px) scale(1)';
            }
        });
    });
    
    // Logo hover effects
    if (logoLink) {
        logoLink.addEventListener('mouseenter', () => {
            logoLink.style.transform = 'translateZ(10px) scale(1.05)';
        });
        
        logoLink.addEventListener('mouseleave', () => {
            logoLink.style.transform = 'translateZ(0px) scale(1)';
        });
    }
    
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
            link.style.transform = 'translateZ(0px) scale(1)';
        });
        
        activeLink.classList.add('active');
        activeLink.style.transform = 'translateZ(4px) scale(1.05)';
    }
    
    // Add click ripple effect
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const ripple = document.createElement('div');
            ripple.classList.add('nav-ripple');
            
            const rect = link.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            link.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// ========================================
// 3D CONTACT PAGE INTERACTIONS
// ========================================

function init3DContactPage() {
    // Simplified contact page - only essential form handling
    const contactForm = document.getElementById('contact-form');
    
    // Form submission handling
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Format message for WhatsApp
            const whatsappMessage = `Hello Dhruv!%0A%0A*Name:* ${data.name}%0A*Email:* ${data.email}%0A*Subject:* ${data.subject}%0A%0A*Message:*%0A${data.message}`;
            
            // WhatsApp phone number (with country code)
            const phoneNumber = '917424971431';
            
            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            // Show success message
            showContactSuccess();
        });
    }
    
    function showContactSuccess() {
        // Simple success notification
        const successNotification = document.createElement('div');
        successNotification.innerHTML = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(15, 23, 42, 0.95);
                backdrop-filter: blur(20px);
                border: 1px solid rgba(99, 102, 241, 0.3);
                border-radius: 12px;
                padding: 24px;
                z-index: 10000;
                color: white;
                text-align: center;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            ">
                <h3 style="margin: 0 0 8px 0; color: #10b981;">Message Sent!</h3>
                <p style="margin: 0; color: #9ca3af;">Thank you for reaching out. I'll get back to you soon!</p>
            </div>
        `;
        
        document.body.appendChild(successNotification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            successNotification.remove();
        }, 3000);
    }
}

// ========================================
// FLOATING TECH ICONS
// ========================================

// ========================================
// FLOATING TECH ICONS (DISABLED - Removed for performance)
// ========================================

// ========================================
// 3D SKILL LEVEL ANIMATIONS
// ========================================

function init3DSkillLevels() {
    if (isReducedMotion) return;
    
    const skillItems = document.querySelectorAll('.skill-item[data-level]');
    
    // Create intersection observer for skill animations
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillItem = entry.target;
                const level = skillItem.getAttribute('data-level');
                const levelFill = skillItem.querySelector('.level-fill-3d');
                
                if (levelFill) {
                    // Set CSS custom property for animation
                    skillItem.style.setProperty('--level-width', `${level}%`);
                    
                    // Add animate class with delay
                    setTimeout(() => {
                        skillItem.classList.add('animate');
                    }, 200);
                    
                    // Animate percentage counter
                    animatePercentage(skillItem, level);
                }
                
                // Unobserve after animation
                skillObserver.unobserve(skillItem);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all skill items
    skillItems.forEach(skillItem => {
        skillObserver.observe(skillItem);
    });
    
    // Add hover effects
    skillItems.forEach(skillItem => {
        skillItem.addEventListener('mouseenter', () => {
            const levelFill = skillItem.querySelector('.level-fill-3d');
            if (levelFill) {
                levelFill.style.transform = 'translateZ(4px) scale(1.05)';
            }
        });
        
        skillItem.addEventListener('mouseleave', () => {
            const levelFill = skillItem.querySelector('.level-fill-3d');
            if (levelFill) {
                levelFill.style.transform = 'translateZ(2px) scale(1)';
            }
        });
    });
}

function animatePercentage(skillItem, targetLevel) {
    const percentageElement = skillItem.querySelector('.level-percentage');
    if (!percentageElement) return;
    
    let currentLevel = 0;
    const increment = targetLevel / 144; // 1 second animation at 144fps
    const duration = 1000; // 1 second
    const stepTime = duration / 144;
    
    const timer = setInterval(() => {
        currentLevel += increment;
        if (currentLevel >= targetLevel) {
            currentLevel = targetLevel;
            clearInterval(timer);
        }
        percentageElement.textContent = Math.round(currentLevel) + '%';
    }, stepTime);
}

// ========================================
// 3D BACKGROUND SYSTEM
// ========================================

// ========================================
// 3D BACKGROUND (DISABLED - Removed for performance)
// ========================================

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initLoadingScreen();
    init3DNavigation();
    init3DInteractions();
    init3DSkillLevels();
    init3DContactPage();
    initSmoothAnimations();
    initFormHandling();
    initPerformanceOptimizations();
    
    console.log('🚀 Portfolio loaded successfully!');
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
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Disable 3D effects on mobile for better performance
        document.querySelectorAll('.stat-card, .skill-category, .project-card, .contact-card').forEach(card => {
            card.style.transform = 'none';
        });
    }
}, 250));

// ========================================
// EXPORT FOR MODULE USAGE (REMOVED - Not needed)
// ========================================
