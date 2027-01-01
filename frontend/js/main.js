/**
 * ============================================================
 * Jagmitra Mahila Nagari Sahakari Pathsanstha - Main JavaScript
 * Features: Navbar, Hero Slider, Language Toggle, Scroll Animations,
 *           Counter Animation, Smooth Scroll, Mobile Menu
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* --------------------------------------------------------
       1. MOBILE MENU TOGGLE
       -------------------------------------------------------- */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('navOverlay');

    function openMenu() {
        hamburger.classList.add('active');
        mobileMenu.classList.add('active');
        mobileMenu.style.display = 'flex';
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Animate slide-in
        requestAnimationFrame(() => {
            mobileMenu.style.right = '0';
        });
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        mobileMenu.style.right = '-100%';
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            mobileMenu.classList.remove('active');
        }, 300);
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Close menu on menu link click (mobile)
    document.querySelectorAll('.navbar__menu-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 1024) {
                closeMenu();
            }
        });
    });


    /* --------------------------------------------------------
       2. NAVBAR SCROLL EFFECT
       -------------------------------------------------------- */
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });


    /* --------------------------------------------------------
       3. HERO IMAGE SLIDER
       -------------------------------------------------------- */
    const track = document.getElementById('heroTrack');
    const dots = document.querySelectorAll('.hero__dot');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    let currentSlide = 0;
    let totalSlides = 0;
    let autoSlideTimer = null;

    if (track) {
        totalSlides = track.children.length;

        function goToSlide(index) {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;
            currentSlide = index;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;

            // Update dots
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        // Auto-slide every 5 seconds
        function startAutoSlide() {
            stopAutoSlide();
            autoSlideTimer = setInterval(nextSlide, 5000);
        }

        function stopAutoSlide() {
            if (autoSlideTimer) clearInterval(autoSlideTimer);
        }

        // Event listeners
        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoSlide(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoSlide(); });

        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => { goToSlide(i); startAutoSlide(); });
        });

        // Touch/swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoSlide();
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
            startAutoSlide();
        }, { passive: true });

        // Pause on hover (desktop)
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', stopAutoSlide);
            heroSection.addEventListener('mouseleave', startAutoSlide);
        }

        startAutoSlide();
    }


    /* --------------------------------------------------------
       4. LANGUAGE TOGGLE (Placeholder Logic)
       -------------------------------------------------------- */
    const langButtons = document.querySelectorAll('.lang-toggle__btn');
    let currentLang = 'mr'; // Default: Marathi

    /**
     * Placeholder: In the future, this will fetch translations
     * from the Flask backend API. For now, it toggles a data
     * attribute on <html> and swaps visible text blocks.
     */
    function setLanguage(lang) {
        currentLang = lang;
        document.documentElement.setAttribute('data-lang', lang);

        langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        // Toggle visibility of bilingual text blocks
        document.querySelectorAll('[data-lang-mr]').forEach(el => {
            el.textContent = lang === 'mr' ? el.dataset.langMr : el.dataset.langEn;
        });

        // Toggle elements with lang-specific class
        document.querySelectorAll('.lang-mr').forEach(el => {
            el.style.display = lang === 'mr' ? '' : 'none';
        });
        document.querySelectorAll('.lang-en').forEach(el => {
            el.style.display = lang === 'en' ? '' : 'none';
        });
    }

    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
        });
    });

    // Initialize with Marathi
    setLanguage('mr');


    /* --------------------------------------------------------
       5. SCROLL REVEAL ANIMATIONS
       -------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optionally unobserve after reveal for performance
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    /* --------------------------------------------------------
       6. ANIMATED COUNTERS
       -------------------------------------------------------- */
    const counters = document.querySelectorAll('[data-count]');

    function animateCounter(el) {
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const duration = 2000; // ms
        const startTime = performance.now();
        const startVal = 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(startVal + (target - startVal) * eased);
            el.textContent = prefix + current.toLocaleString('en-IN') + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(el => counterObserver.observe(el));


    /* --------------------------------------------------------
       7. SCROLL-TO-TOP BUTTON
       -------------------------------------------------------- */
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    function handleScrollTop() {
        if (window.pageYOffset > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleScrollTop, { passive: true });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    /* --------------------------------------------------------
       8. SMOOTH SCROLL for anchor links
       -------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = navbar.offsetHeight + 10;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });


    /* --------------------------------------------------------
       9. WINDOW RESIZE: close mobile menu if desktop
       -------------------------------------------------------- */
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            closeMenu();
        }
    });


    /* --------------------------------------------------------
       10. GALLERY CATEGORY FILTER
       -------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const galleryCards = document.querySelectorAll('.gallery-card');

    if (filterButtons.length > 0 && galleryCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                galleryCards.forEach(card => {
                    const category = card.dataset.category;
                    if (filter === 'all' || category === filter) {
                        card.classList.remove('hidden');
                        // Trigger soft appearance animation
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(15px)';
                        requestAnimationFrame(() => {
                            card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        });
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }


    /* --------------------------------------------------------
       11. GALLERY LIGHTBOX MODAL (Full Size Image Viewer)
       -------------------------------------------------------- */
    const lightboxModal = document.getElementById('lightboxModal');

    if (lightboxModal) {
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxTitle = document.getElementById('lightboxTitle');
        const lightboxDesc = document.getElementById('lightboxDesc');
        const lightboxCounter = document.getElementById('lightboxCounter');
        const lightboxCategory = document.getElementById('lightboxCategory');
        const closeBtn = document.getElementById('lightboxClose');
        const prevBtn = document.getElementById('lightboxPrev');
        const nextBtn = document.getElementById('lightboxNext');

        let currentGalleryIndex = 0;
        let visibleGalleryCards = [];

        function getVisibleCards() {
            return Array.from(document.querySelectorAll('.gallery-card:not(.hidden)'));
        }

        function updateLightboxContent(index) {
            visibleGalleryCards = getVisibleCards();
            if (visibleGalleryCards.length === 0) return;

            if (index < 0) index = visibleGalleryCards.length - 1;
            if (index >= visibleGalleryCards.length) index = 0;
            currentGalleryIndex = index;

            const card = visibleGalleryCards[currentGalleryIndex];
            const imgElem = card.querySelector('.gallery-card__thumb img');
            const fullSrc = card.dataset.fullSrc || imgElem.src;

            // Fade transition for image
            lightboxImg.style.opacity = '0';
            lightboxImg.style.transform = 'scale(0.96)';

            setTimeout(() => {
                lightboxImg.src = fullSrc;
                lightboxImg.alt = imgElem.alt || 'Jagmitra Bank Photo';

                // Language-aware text
                const isMr = (document.documentElement.getAttribute('data-lang') || 'mr') === 'mr';
                const titleText = isMr ? (card.dataset.titleMr || '') : (card.dataset.titleEn || card.dataset.titleMr || '');
                const descText = isMr ? (card.dataset.descMr || '') : (card.dataset.descEn || card.dataset.descMr || '');
                const catText = isMr ? (card.dataset.categoryNameMr || '') : (card.dataset.categoryNameEn || '');

                if (lightboxTitle) lightboxTitle.textContent = titleText;
                if (lightboxDesc) lightboxDesc.textContent = descText;
                if (lightboxCategory) lightboxCategory.textContent = catText;

                // Numbers in Marathi numerals if in Marathi mode
                const marathiNumerals = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
                function toDevanagariNum(n) {
                    return String(n).split('').map(d => marathiNumerals[parseInt(d, 10)] || d).join('');
                }

                if (lightboxCounter) {
                    const currentNum = isMr ? toDevanagariNum(currentGalleryIndex + 1) : (currentGalleryIndex + 1);
                    const totalNum = isMr ? toDevanagariNum(visibleGalleryCards.length) : visibleGalleryCards.length;
                    lightboxCounter.textContent = `${currentNum} / ${totalNum}`;
                }

                lightboxImg.style.opacity = '1';
                lightboxImg.style.transform = 'scale(1)';
            }, 150);
        }

        function openLightbox(card) {
            visibleGalleryCards = getVisibleCards();
            const index = visibleGalleryCards.indexOf(card);
            currentGalleryIndex = index >= 0 ? index : 0;

            lightboxModal.classList.add('active');
            lightboxModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            updateLightboxContent(currentGalleryIndex);
        }

        function closeLightbox() {
            lightboxModal.classList.remove('active');
            lightboxModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        function nextLightbox() {
            updateLightboxContent(currentGalleryIndex + 1);
        }

        function prevLightbox() {
            updateLightboxContent(currentGalleryIndex - 1);
        }

        // Attach click to cards
        galleryCards.forEach(card => {
            card.addEventListener('click', () => {
                openLightbox(card);
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); nextLightbox(); });
        if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); prevLightbox(); });

        // Click on backdrop (outside dialog) closes modal
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal || e.target.classList.contains('lightbox-modal__dialog')) {
                closeLightbox();
            }
        });

        // Keyboard navigation (Escape, Left, Right)
        document.addEventListener('keydown', (e) => {
            if (!lightboxModal.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextLightbox();
            if (e.key === 'ArrowLeft') prevLightbox();
        });

        // Touch swipe support on modal
        let touchStartX = 0;
        let touchEndX = 0;

        lightboxModal.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightboxModal.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 40) {
                if (diff > 0) nextLightbox();
                else prevLightbox();
            }
        }, { passive: true });
    }

});

