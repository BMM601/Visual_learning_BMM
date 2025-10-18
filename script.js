// Visual Learning Hub - Interactive JavaScript
document.addEventListener('DOMContentLoaded', function () {

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update active nav link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');

                // Add pulse animation to SVG containers
                const svgContainers = entry.target.querySelectorAll('.svg-container');
                svgContainers.forEach((container, index) => {
                    setTimeout(() => {
                        container.classList.add('pulse');
                    }, index * 200);
                });
            }
        });
    }, observerOptions);

    // Observe all content sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Interactive color wheel
    const colorWheel = document.querySelector('.color-wheel');
    if (colorWheel) {
        colorWheel.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.1) rotate(10deg)';
            this.style.transition = 'transform 0.3s ease';
        });

        colorWheel.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    // Interactive compression diagram
    const compressionDiagram = document.querySelector('.compression-diagram');
    if (compressionDiagram) {
        compressionDiagram.addEventListener('click', function () {
            const rects = this.querySelectorAll('rect');
            rects.forEach((rect, index) => {
                setTimeout(() => {
                    rect.style.transform = 'scale(1.1)';
                    rect.style.transition = 'transform 0.2s ease';
                    setTimeout(() => {
                        rect.style.transform = 'scale(1)';
                    }, 200);
                }, index * 100);
            });
        });
    }

    // Layout balance interaction
    const layoutBalance = document.querySelector('.layout-balance');
    if (layoutBalance) {
        layoutBalance.addEventListener('mouseover', function () {
            const elements = this.querySelectorAll('rect, circle, polygon');
            elements.forEach((element, index) => {
                setTimeout(() => {
                    element.style.filter = 'brightness(1.2)';
                    element.style.transition = 'filter 0.3s ease';
                }, index * 100);
            });
        });

        layoutBalance.addEventListener('mouseout', function () {
            const elements = this.querySelectorAll('rect, circle, polygon');
            elements.forEach(element => {
                element.style.filter = 'brightness(1)';
            });
        });
    }

    // Video lazy loading and interaction
    const videoWrappers = document.querySelectorAll('.video-wrapper');

    videoWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', function () {
            const videoSrc = this.getAttribute('data-video');
            const videoContainer = this.parentElement;

            // Hide poster and show video
            this.style.display = 'none';

            // Add loading indicator
            const loadingDiv = document.createElement('div');
            loadingDiv.className = 'video-loading';
            loadingDiv.textContent = 'جاري تحميل الفيديو...';
            videoContainer.appendChild(loadingDiv);

            // Create video element
            const video = document.createElement('video');
            video.controls = true;
            video.preload = 'metadata';
            video.style.width = '100%';
            video.style.height = 'auto';
            video.style.borderRadius = '15px';
            video.style.background = 'transparent';
            video.style.minHeight = '300px';
            video.style.maxHeight = '500px';
            video.style.objectFit = 'contain';
            video.style.display = 'none';

            const source = document.createElement('source');
            source.src = videoSrc;
            source.type = 'video/mp4';

            video.appendChild(source);
            videoContainer.appendChild(video);

            // Video loading events
            video.addEventListener('loadstart', function () {
                loadingDiv.style.display = 'block';
            });

            video.addEventListener('loadedmetadata', function () {
                loadingDiv.style.display = 'none';
                video.style.display = 'block';
                video.style.opacity = '1';
            });

            video.addEventListener('canplay', function () {
                this.style.opacity = '1';
                this.style.transition = 'opacity 0.3s ease';
                this.play().catch(e => console.log('Auto-play prevented:', e));
            });

            video.addEventListener('error', function () {
                loadingDiv.textContent = 'خطأ في تحميل الفيديو';
                loadingDiv.style.color = '#ff6b6b';
            });

            // Add interaction effects
            video.addEventListener('play', function () {
                videoContainer.style.transform = 'scale(1.02)';
                videoContainer.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
                videoContainer.style.transition = 'all 0.3s ease';
            });

            video.addEventListener('pause', function () {
                videoContainer.style.transform = 'scale(1)';
                videoContainer.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            });

            // Video will play without close button
            // Users can use browser back button or refresh to return
        });
    });

    // Contact icons interaction
    const contactIcons = document.querySelectorAll('.contact-icon');
    contactIcons.forEach(icon => {
        icon.addEventListener('click', function () {
            this.style.transform = 'scale(1.3) rotate(360deg)';
            this.style.transition = 'transform 0.6s ease';

            setTimeout(() => {
                this.style.transform = 'scale(1) rotate(0deg)';
            }, 600);
        });
    });

    // Learning points animation
    const learningPoints = document.querySelectorAll('.learning-points li');
    learningPoints.forEach((point, index) => {
        point.addEventListener('mouseenter', function () {
            this.style.transform = 'translateX(-10px)';
            this.style.color = '#4A90E2';
            this.style.transition = 'all 0.3s ease';
        });

        point.addEventListener('mouseleave', function () {
            this.style.transform = 'translateX(0)';
            this.style.color = '#4A5568';
        });
    });

    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');

    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop;
    });

    // Add smooth transition to header
    header.style.transition = 'transform 0.3s ease';

    // CTA button click effect
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function (e) {
            e.preventDefault();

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

            // Scroll to visual basics section
            const targetSection = document.querySelector('#visual-basics');
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Add ripple effect CSS
    const style = document.createElement('style');
    style.textContent = `
        .cta-button {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Keyboard navigation support
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function () {
        document.body.classList.remove('keyboard-navigation');
    });

    // Add keyboard navigation styles
    const keyboardStyle = document.createElement('style');
    keyboardStyle.textContent = `
        .keyboard-navigation *:focus {
            outline: 2px solid #4A90E2 !important;
            outline-offset: 2px !important;
        }
    `;
    document.head.appendChild(keyboardStyle);

    // Performance optimization: Lazy load videos
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const video = entry.target;
                video.load();
                videoObserver.unobserve(video);
            }
        });
    });

    videos.forEach(video => {
        videoObserver.observe(video);
    });

    // Add loading states
    const addLoadingState = (element) => {
        element.style.opacity = '0.7';
        element.style.pointerEvents = 'none';
    };

    const removeLoadingState = (element) => {
        element.style.opacity = '1';
        element.style.pointerEvents = 'auto';
    };

    // Console welcome message
    console.log(`
    🎨 Visual Learning Hub - Interactive Features Loaded
    ================================================
    
    Features available:
    • Smooth scrolling navigation
    • Interactive SVG animations
    • Video hover effects
    • Scroll-triggered animations
    • Keyboard navigation support
    • Performance optimizations
    
    Developed with modern web technologies and AI assistance.
    `);

    // Initialize all animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Utility functions
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Throttle function for scroll events
const throttle = (func, limit) => {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { debounce, throttle };
}
