/* ============================================
   PROFESSIONAL SCROLL ANIMATIONS
   Inspired by ikilledacactus.com
   Clean | Minimal | Elegant
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    
    // Detect mobile
    const isMobile = window.innerWidth <= 768;
    
    // Professional easing - smooth and elegant
    const smoothEase = 'power2.out';
    const defaultDuration = isMobile ? 0.8 : 1.2;
    
    // Set GSAP defaults
    gsap.defaults({
        ease: smoothEase,
        duration: defaultDuration
    });
    
    // Disable AOS - we use GSAP
    if (typeof AOS !== 'undefined') {
        AOS.init({ disable: true });
    }
    
    // Clean up AOS attributes
    document.querySelectorAll('[data-aos]').forEach(el => {
        el.classList.remove('aos-init', 'aos-animate');
    });
    
    // ============================================
    // MINIMAL STYLES
    // ============================================
    const styles = document.createElement('style');
    styles.textContent = `
        /* Scroll Progress - thin elegant line */
        .scroll-line {
            position: fixed;
            top: 0;
            left: 0;
            height: 2px;
            width: 0%;
            background: linear-gradient(90deg, #de2828, #eda613);
            z-index: 99999;
        }
        
        /* Reveal animation helper */
        .will-reveal {
            opacity: 0;
            transform: translateY(40px);
        }
        
        /* Line reveal for headings */
        .line-reveal {
            overflow: hidden;
        }
        
        .line-reveal-inner {
            transform: translateY(100%);
            display: block;
        }
    `;
    document.head.appendChild(styles);
    
    // ============================================
    // SCROLL PROGRESS LINE
    // ============================================
    const scrollLine = document.createElement('div');
    scrollLine.className = 'scroll-line';
    document.body.appendChild(scrollLine);
    
    gsap.to(scrollLine, {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5
        }
    });
    
    // ============================================
    // SMOOTH REVEAL FUNCTION
    // Core animation - fade up with stagger
    // ============================================
    function revealOnScroll(elements, options = {}) {
        const defaults = {
            y: 60,
            duration: defaultDuration,
            stagger: 0.1,
            start: 'top 85%',
            delay: 0
        };
        const settings = { ...defaults, ...options };
        
        elements.forEach((el, index) => {
            gsap.set(el, { opacity: 0, y: settings.y });
            
            ScrollTrigger.create({
                trigger: el,
                start: settings.start,
                onEnter: () => {
                    gsap.to(el, {
                        opacity: 1,
                        y: 0,
                        duration: settings.duration,
                        delay: settings.delay + (index * settings.stagger),
                        ease: smoothEase
                    });
                },
                once: true
            });
        });
    }
    
    // ============================================
    // HERO SECTION - GOD FIGURE CINEMATIC ENTRY
    // ============================================
    const godFigure = document.querySelector('.god');
    if (godFigure) {
        const godImg = godFigure.querySelector('img');
        
        // Create golden glow overlay
        const glowOverlay = document.createElement('div');
        glowOverlay.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 150%;
            height: 150%;
            transform: translate(-50%, -50%);
            background: radial-gradient(circle, rgba(237, 166, 19, 0.4) 0%, transparent 70%);
            opacity: 0;
            pointer-events: none;
            z-index: -1;
        `;
        godFigure.style.position = 'relative';
        godFigure.appendChild(glowOverlay);
        
        // Initial state
        gsap.set(godFigure, { opacity: 0, scale: 0.5, rotationY: -30 });
        gsap.set(godImg, { filter: 'brightness(0)' });
        
        // Cinematic entry timeline
        const godTl = gsap.timeline({ delay: 0.3 });
        
        godTl
            .to(godFigure, {
                opacity: 1,
                scale: 1,
                rotationY: 0,
                duration: 1.5,
                ease: 'power4.out'
            })
            .to(godImg, {
                filter: 'brightness(1)',
                duration: 1,
                ease: 'power2.out'
            }, '-=1')
            .to(glowOverlay, {
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out'
            }, '-=0.5')
            .to(glowOverlay, {
                opacity: 0.3,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        
        // Subtle floating animation
        gsap.to(godFigure, {
            y: -15,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 2
        });
    }
    
    // ============================================
    // MAIN COUPLE IMAGE - CINEMATIC MASK REVEAL
    // ============================================
    const mainImg = document.querySelector('.mainimg');
    if (mainImg) {
        const mainImgImg = mainImg.querySelector('img');
        
        // Create reveal mask
        const revealMask = document.createElement('div');
        revealMask.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #de2828 0%, #eda613 100%);
            z-index: 10;
            transform-origin: right;
        `;
        
        // Create glow effect
        const imageGlow = document.createElement('div');
        imageGlow.style.cssText = `
            position: absolute;
            top: -20px;
            left: -20px;
            right: -20px;
            bottom: -20px;
            background: linear-gradient(135deg, rgba(222, 40, 40, 0.3) 0%, rgba(237, 166, 19, 0.3) 100%);
            filter: blur(20px);
            opacity: 0;
            z-index: -1;
        `;
        
        mainImg.style.position = 'relative';
        mainImg.style.overflow = 'hidden';
        mainImg.appendChild(revealMask);
        mainImg.appendChild(imageGlow);
        
        // Initial state
        gsap.set(mainImg, { opacity: 1 });
        gsap.set(mainImgImg, { scale: 1.3, filter: 'blur(10px)' });
        
        ScrollTrigger.create({
            trigger: mainImg,
            start: 'top 80%',
            onEnter: () => {
                const tl = gsap.timeline();
                
                tl
                    // Mask slides away
                    .to(revealMask, {
                        scaleX: 0,
                        duration: 1.2,
                        ease: 'power4.inOut'
                    })
                    // Image zooms in and unblurs
                    .to(mainImgImg, {
                        scale: 1,
                        filter: 'blur(0px)',
                        duration: 1.5,
                        ease: 'power3.out'
                    }, '-=0.8')
                    // Glow appears
                    .to(imageGlow, {
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power2.out'
                    }, '-=0.5');
            },
            once: true
        });
        
        // Hover effect (desktop only)
        if (!isMobile) {
            mainImg.addEventListener('mouseenter', () => {
                gsap.to(mainImgImg, {
                    scale: 1.05,
                    duration: 0.5,
                    ease: 'power2.out'
                });
                gsap.to(imageGlow, {
                    opacity: 0.8,
                    duration: 0.3
                });
            });
            
            mainImg.addEventListener('mouseleave', () => {
                gsap.to(mainImgImg, {
                    scale: 1,
                    duration: 0.5,
                    ease: 'power2.out'
                });
                gsap.to(imageGlow, {
                    opacity: 0.5,
                    duration: 0.3
                });
            });
        }
    }
    
    // ============================================
    // HEADINGS - Line by Line Reveal
    // ============================================
    document.querySelectorAll('.heading').forEach(heading => {
        gsap.set(heading, { opacity: 0, y: 40 });
        
        ScrollTrigger.create({
            trigger: heading,
            start: 'top 88%',
            onEnter: () => {
                gsap.to(heading, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: smoothEase
                });
            },
            once: true
        });
    });
    
    // ============================================
    // COUPLE SECTION - Staggered Reveal
    // ============================================
    const coupleSection = document.querySelector('#couple');
    if (coupleSection) {
        const groomCol = coupleSection.querySelector('.col-md-5:first-of-type');
        const brideCol = coupleSection.querySelector('.col-md-5:last-of-type');
        const wedText = coupleSection.querySelector('.wed');
        const figures = coupleSection.querySelectorAll('figure.groom');
        
        // Set initial states
        [groomCol, brideCol].forEach((col, i) => {
            if (col) gsap.set(col, { opacity: 0, x: i === 0 ? -60 : 60 });
        });
        if (wedText) gsap.set(wedText, { opacity: 0, scale: 0.9 });
        figures.forEach(fig => gsap.set(fig, { opacity: 0, y: 30 }));
        
        ScrollTrigger.create({
            trigger: coupleSection,
            start: 'top 75%',
            onEnter: () => {
                const tl = gsap.timeline();
                
                // Groom slides in
                if (groomCol) {
                    tl.to(groomCol, {
                        opacity: 1,
                        x: 0,
                        duration: 1,
                        ease: smoothEase
                    }, 0);
                }
                
                // Bride slides in
                if (brideCol) {
                    tl.to(brideCol, {
                        opacity: 1,
                        x: 0,
                        duration: 1,
                        ease: smoothEase
                    }, 0.15);
                }
                
                // Weds text
                if (wedText) {
                    tl.to(wedText, {
                        opacity: 1,
                        scale: 1,
                        duration: 0.8,
                        ease: 'back.out(1.2)'
                    }, 0.3);
                }
                
                // Figures
                figures.forEach((fig, i) => {
                    tl.to(fig, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: smoothEase
                    }, 0.2 + i * 0.1);
                });
            },
            once: true
        });
    }
    
    // ============================================
    // TIMER - Staggered Counter Reveal
    // ============================================
    const timerItems = document.querySelectorAll('.timer ul li');
    timerItems.forEach((item, i) => {
        gsap.set(item, { opacity: 0, y: 40 });
    });
    
    ScrollTrigger.create({
        trigger: '.timer',
        start: 'top 80%',
        onEnter: () => {
            timerItems.forEach((item, i) => {
                gsap.to(item, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: i * 0.12,
                    ease: smoothEase
                });
            });
        },
        once: true
    });
    
    // ============================================
    // RITUAL SECTIONS - Clean Fade Up
    // ============================================
    document.querySelectorAll('figure.rituals').forEach(figure => {
        gsap.set(figure, { opacity: 0, y: 50 });
        
        ScrollTrigger.create({
            trigger: figure,
            start: 'top 85%',
            onEnter: () => {
                gsap.to(figure, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: smoothEase
                });
            },
            once: true
        });
    });
    
    // ============================================
    // SBOX - Staggered Reveal
    // ============================================
    document.querySelectorAll('.reception-wrap').forEach(wrap => {
        const boxes = wrap.querySelectorAll('.sbox');
        
        boxes.forEach(box => {
            gsap.set(box, { opacity: 0, y: 50 });
        });
        
        ScrollTrigger.create({
            trigger: wrap,
            start: 'top 80%',
            onEnter: () => {
                boxes.forEach((box, i) => {
                    gsap.to(box, {
                        opacity: 1,
                        y: 0,
                        duration: 0.9,
                        delay: i * 0.15,
                        ease: smoothEase
                    });
                });
            },
            once: true
        });
    });
    
    // ============================================
    // GALLERY - Grid Reveal with Stagger
    // ============================================
    const galleryItems = document.querySelectorAll('.gallery-wrap li');
    galleryItems.forEach(item => {
        gsap.set(item, { opacity: 0, y: 40 });
    });
    
    // Batch reveal for better performance
    ScrollTrigger.batch(galleryItems, {
        start: 'top 90%',
        onEnter: batch => {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.08,
                ease: smoothEase
            });
        },
        once: true
    });
    
    // ============================================
    // BANNER LINE - Elegant Reveal
    // ============================================
    const bannerLine = document.querySelector('.banner-line');
    if (bannerLine) {
        const bannerElements = bannerLine.querySelectorAll('h2, .heading-tag');
        
        gsap.set(bannerLine, { opacity: 0 });
        bannerElements.forEach(el => gsap.set(el, { opacity: 0, y: 30 }));
        
        ScrollTrigger.create({
            trigger: bannerLine,
            start: 'top 85%',
            onEnter: () => {
                gsap.to(bannerLine, { opacity: 1, duration: 0.5 });
                bannerElements.forEach((el, i) => {
                    gsap.to(el, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: 0.1 + i * 0.15,
                        ease: smoothEase
                    });
                });
            },
            once: true
        });
    }
    
    // ============================================
    // NOTE SECTION - Final Reveal
    // ============================================
    const noteSection = document.querySelector('#note');
    if (noteSection) {
        const noteContent = noteSection.querySelector('.text-center');
        const noteElements = noteContent ? noteContent.querySelectorAll('p, h6') : [];
        
        if (noteContent) gsap.set(noteContent, { opacity: 0, y: 40 });
        noteElements.forEach(el => gsap.set(el, { opacity: 0, y: 20 }));
        
        ScrollTrigger.create({
            trigger: noteSection,
            start: 'top 75%',
            onEnter: () => {
                if (noteContent) {
                    gsap.to(noteContent, {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: smoothEase
                    });
                }
                noteElements.forEach((el, i) => {
                    gsap.to(el, {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        delay: 0.2 + i * 0.12,
                        ease: smoothEase
                    });
                });
            },
            once: true
        });
    }
    
    // ============================================
    // SCROLL ARROWS - Subtle Bounce
    // ============================================
    document.querySelectorAll('.top_arrow a').forEach(arrow => {
        gsap.to(arrow, {
            y: 6,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });
    
    // ============================================
    // INITIAL PAGE LOAD
    // ============================================
    gsap.from('header', {
        opacity: 0,
        y: -40,
        duration: 1.2,
        ease: smoothEase
    });
    
    gsap.from('.mob-toggle', {
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: smoothEase
    });
    
    gsap.from('.repro', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.6,
        ease: smoothEase
    });
    
    // ============================================
    // HOVER EFFECTS - Desktop Only
    // ============================================
    if (!isMobile) {
        // Figures hover
        document.querySelectorAll('figure.groom, figure.rituals').forEach(fig => {
            fig.addEventListener('mouseenter', () => {
                gsap.to(fig, { scale: 1.03, duration: 0.4, ease: 'power2.out' });
            });
            fig.addEventListener('mouseleave', () => {
                gsap.to(fig, { scale: 1, duration: 0.4, ease: 'power2.out' });
            });
        });
        
        // Gallery hover
        galleryItems.forEach(item => {
            const img = item.querySelector('img');
            if (img) {
                item.addEventListener('mouseenter', () => {
                    gsap.to(img, { scale: 1.05, duration: 0.5, ease: 'power2.out' });
                });
                item.addEventListener('mouseleave', () => {
                    gsap.to(img, { scale: 1, duration: 0.5, ease: 'power2.out' });
                });
            }
        });
        
        // Timer hover
        timerItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                gsap.to(item, { y: -5, duration: 0.3, ease: 'power2.out' });
            });
            item.addEventListener('mouseleave', () => {
                gsap.to(item, { y: 0, duration: 0.3, ease: 'power2.out' });
            });
        });
    }
    
    // Refresh on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
    });
    
    // ============================================
    // SCROLL UP BUTTON
    // ============================================
    const scrollUpBtn = document.querySelector('.scrollup');
    if (scrollUpBtn) {
        // Show/hide on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollUpBtn.classList.add('visible');
            } else {
                scrollUpBtn.classList.remove('visible');
            }
        });
        
        // Smooth scroll to top
        scrollUpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            gsap.to(window, {
                scrollTo: { y: 0 },
                duration: 1.5,
                ease: 'power3.inOut'
            });
        });
    }
    
    // ============================================
    // FLOATING PETALS - Wedding Theme
    // ============================================
    function createFloatingPetals() {
        const petalsContainer = document.createElement('div');
        petalsContainer.className = 'floating-petals';
        document.body.appendChild(petalsContainer);
        
        const petalEmojis = ['🌸', '🌺', '💐', '🪷', '✨', '💫'];
        const petalCount = isMobile ? 8 : 15;
        
        for (let i = 0; i < petalCount; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
            petal.style.left = Math.random() * 100 + '%';
            petal.style.animationDelay = Math.random() * 10 + 's';
            petal.style.animationDuration = (8 + Math.random() * 6) + 's';
            petalsContainer.appendChild(petal);
        }
    }
    
    // Create petals after a delay
    setTimeout(createFloatingPetals, 2000);
    
    // ============================================
    // HEADER SECTION ENTRANCE ANIMATION
    // ============================================
    const headerSection = document.querySelector('#header');
    if (headerSection) {
        const container = headerSection.querySelector('.container');
        const downArrow = headerSection.querySelector('.top_arrow');
        
        // Animate container entrance
        if (container) {
            gsap.from(container, {
                opacity: 0,
                scale: 0.9,
                duration: 1.5,
                delay: 0.2,
                ease: 'power3.out'
            });
        }
        
        // Animate down arrow
        if (downArrow) {
            gsap.from(downArrow, {
                opacity: 0,
                y: -30,
                duration: 1,
                delay: 1.5,
                ease: 'bounce.out'
            });
        }
    }
    
    // ============================================
    // AUDIO PLAYER ANIMATION
    // ============================================
    const audioPlayer = document.querySelector('.repro');
    if (audioPlayer) {
        // Pulse animation on play
        const audio = audioPlayer.querySelector('audio');
        if (audio) {
            audio.addEventListener('play', () => {
                gsap.to(audioPlayer, {
                    scale: 1.05,
                    duration: 0.3,
                    yoyo: true,
                    repeat: 1,
                    ease: 'power2.out'
                });
            });
        }
    }
    
    console.log('✨ Professional Animations Loaded');
});
