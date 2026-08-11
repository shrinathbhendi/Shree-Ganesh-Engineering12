document.addEventListener('DOMContentLoaded', () => {
    // 1. STICKY NAVBAR SCROLL ACTION
    const mainHeader = document.querySelector('.main-header');
    const backToTopBtn = document.querySelector('.back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader?.classList.add('scrolled');
        } else {
            mainHeader?.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (window.scrollY > 300) {
            backToTopBtn?.classList.add('active');
        } else {
            backToTopBtn?.classList.remove('active');
        }
    });

    // Back to top click handler
    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 2. MOBILE TOGGLE NAVIGATION
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking links (mobile)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. PHONE / TOUCH SCREEN HOVER & ACTIVE ANIMATIONS
    const touchElements = document.querySelectorAll('.counter-card, .choose-card, .product-card, .about-img-box, .about-img-box img, .btn, .gallery-item');
    touchElements.forEach(element => {
        element.addEventListener('touchstart', () => {
            element.classList.add('touch-active');
        }, { passive: true });

        element.addEventListener('touchend', () => {
            setTimeout(() => {
                element.classList.remove('touch-active');
            }, 400);
        }, { passive: true });
    });

    // 4. SCROLL REVEAL INTERSECTION OBSERVER FOR ABOUT SECTION & COMPONENTS
    const revealElements = document.querySelectorAll('.about-grid, .about, .choose-grid, .section-title-wrapper, .counters-container, .counters-section, .products-marquee-wrapper, #products, .why-choose-us, .reviews, #reviews');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }
});
