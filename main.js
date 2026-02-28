document.addEventListener('DOMContentLoaded', () => {
    // 1. Core Engine: Sync Lenis with GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.002 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    window.lenis = lenis;

    // 2. High-End Cursor Customization
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (isTouch) {
        if(dot) dot.style.display = 'none';
        if(ring) ring.style.display = 'none';
    } else {
        gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
        window.addEventListener('mousemove', (e) => {
            gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1 });
            gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.4, ease: 'power2.out' });
        });

        // Elevated Hover Triggers
        document.querySelectorAll('a, button, .focus-card, .project-card, .node-point, .logo').forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(ring, { scale: 1.8, backgroundColor: 'rgba(47, 92, 255, 0.05)', borderColor: '#2f5cff', duration: 0.3 });
                gsap.to(dot, { scale: 0, opacity: 0, duration: 0.3 }); // Hide dot on hover for luxury feel
            });
            el.addEventListener('mouseleave', () => {
                gsap.to(ring, { scale: 1, backgroundColor: 'transparent', borderColor: '#1a1a1a', duration: 0.3 });
                gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3 });
            });
        });
    }

    // 3. Cinematic Entrance Timeline
    const mainTl = gsap.timeline();
    mainTl.to('body', { opacity: 1, duration: 0.2 })
          .from('.hero-monogram', { opacity: 0, scale: 0.8, duration: 2, ease: 'power2.out' })
          .from('.logo, .nav-links', { opacity: 0, y: -20, stagger: 0.1, duration: 0.8, ease: 'power3.out' }, '-=1.5')
          .from('.vertical-id', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out' }, '-=1')
          .from('.identity-badge', { opacity: 0, scale: 0.95, duration: 1, ease: 'power3.out' }, '-=0.8')
          .from('.editorial-headline', { opacity: 0, y: 30, duration: 1.5, ease: 'power4.out' }, '-=1')
          .from('.editorial-desc', { opacity: 0, y: 20, duration: 1, ease: 'power3.out' }, '-=1.2')
          .from('.meta-item-v2', { opacity: 0, y: 10, stagger: 0.1, duration: 1, ease: 'power3.out' }, '-=0.8')
          .from('.hero-philosophy', { opacity: 0, x: -20, duration: 1.2, ease: 'power3.out' }, '-=0.6')
          .from('.side-panel', { opacity: 0, x: 30, duration: 1.2, ease: 'power3.out' }, '-=1.5');

    // 4. Subtle Mouse Parallax on Headline
    const headline = document.querySelector('.editorial-headline');
    if (!isTouch && headline) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX - window.innerWidth / 2) * 0.012;
            const y = (e.clientY - window.innerHeight / 2) * 0.012;
            gsap.to(headline, { x: x, y: y, duration: 0.9, ease: 'power2.out' });
        });
    }

    // 5. Metric Count-Up Logic (Section 1 & 8)
    const countUp = (selector) => {
        document.querySelectorAll(selector).forEach(num => {
            const target = parseInt(num.getAttribute('data-val'));
            gsap.to(num, {
                scrollTrigger: {
                    trigger: num,
                    start: 'top 95%',
                },
                innerText: target,
                duration: 2.5,
                snap: { innerText: 1 },
                ease: 'power4.out',
                onUpdate: function() {
                    const current = Math.floor(this.targets()[0].innerText);
                    num.innerText = current.toString().padStart(2, '0') + '+';
                }
            });
        });
    };
    countUp('.metric-num');

    // 5. Expertise Dashboard: Progress Circle Animation (Section 3)
    document.querySelectorAll('.progress-bar').forEach(bar => {
        const pct = parseInt(bar.getAttribute('data-pct'));
        const offset = 251.2 - (251.2 * pct / 100);
        
        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: 'top 90%',
            },
            strokeDashoffset: offset,
            duration: 1.5,
            ease: 'power2.out'
        });
    });

    // 6. Thinking Architecture Sequence (Section 6)
    const archTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.thinking-architecture',
            start: 'top 70%',
        }
    });

    archTl.to('.main-connect-line', { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' })
          .from('.arch-node', { 
              opacity: 0, 
              scale: 0.8, 
              y: 20, 
              stagger: 0.3, 
              duration: 1, 
              ease: 'power3.out' 
          }, '-=1.5');

    // Data Flow Animation (Infinite)
    const dots = document.querySelectorAll('.data-dot');
    dots.forEach((dot, i) => {
        gsap.to(dot, {
            motionPath: {
                path: '.main-connect-line',
                align: '.main-connect-line',
                alignOrigin: [0.5, 0.5],
                autoRotate: true
            },
            duration: 4,
            repeat: -1,
            ease: 'none',
            delay: i * 2,
            opacity: 1
        });
    });

    // 7. Intelligence Dashboard Sequence
    gsap.to('.headline-line', {
        scrollTrigger: {
            trigger: '.dashboard-header',
            start: 'top 85%',
        },
        width: '100%',
        duration: 1.5,
        ease: 'power4.out'
    });

    // 8. Strategic Deployments Sequence (Section 5)
    gsap.to('.headline-line-center', {
        scrollTrigger: {
            trigger: '.deployments-header',
            start: 'top 85%',
        },
        width: '100px',
        maxWidth: '100%',
        duration: 1.5,
        ease: 'power4.out'
    });

    document.querySelectorAll('.case-study-panel').forEach((panel, i) => {
        gsap.from(panel, {
            scrollTrigger: {
                trigger: panel,
                start: 'top 90%',
            },
            opacity: 0,
            x: i % 2 === 0 ? -50 : 50,
            duration: 1.5,
            ease: 'power4.out'
        });

        // Horizontal Parallax on Scroll
        gsap.to(panel.querySelector('.case-study-img'), {
            scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            },
            scale: 1.1,
            ease: 'none'
        });
    });

    document.querySelectorAll('.mod-panel').forEach((panel, i) => {
        // Entrance reveal
        gsap.from(panel, {
            scrollTrigger: {
                trigger: panel,
                start: 'top 90%',
            },
            opacity: 0,
            y: 40,
            duration: 1.2,
            delay: i * 0.1,
            ease: 'power3.out'
        });

        // Ring animation
        const ring = panel.querySelector('.ring-progress');
        if(ring) {
            const pct = parseInt(ring.getAttribute('data-pct'));
            const circumference = 282.7;
            const offset = circumference - (pct / 100) * circumference;
            
            gsap.to(ring, {
                scrollTrigger: {
                    trigger: panel,
                    start: 'top 85%',
                },
                strokeDashoffset: offset,
                duration: 2.5,
                ease: 'power3.out',
                delay: 0.5 + (i * 0.1)
            });
        }
    });

    // 9. Credibility Showcase Sequence (Sections 7 & 8)
    document.querySelectorAll('.verification-module').forEach((mod, i) => {
        const check = mod.querySelector('.check-path');
        gsap.from(mod, {
            scrollTrigger: {
                trigger: mod,
                start: 'top 90%',
            },
            opacity: 0,
            x: -20,
            duration: 1,
            delay: i * 0.2,
            ease: 'power3.out',
            onComplete: () => {
                if(check) gsap.to(check, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.out' });
            }
        });
    });

    gsap.to('.intelligence-line', {
        scrollTrigger: {
            trigger: '.metrics-dashboard-v2',
            start: 'top 85%',
        },
        width: '100%',
        duration: 2,
        ease: 'power4.out'
    });

    document.querySelectorAll('.metric-val-v2').forEach(num => {
        const target = parseInt(num.getAttribute('data-val'));
        gsap.to(num, {
            scrollTrigger: {
                trigger: num,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            innerText: target,
            duration: 2.5,
            snap: { innerText: 1 },
            ease: 'power3.out',
            onUpdate: function() {
                num.innerText = Math.ceil(this.targets()[0].innerText).toString().padStart(2, '0');
            }
        });
    });

    // 10. General Section Reveals (Story, Projects, credentials, Identity)
    const revealItems = document.querySelectorAll('.project-card, .timeline-node-v2, .portrait-wrapper, .collaboration-interface, .editorial-footer-v2, .metrics-zone');
    revealItems.forEach(item => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 1.2,
            stagger: 0.2,
            ease: 'power3.out'
        });
    });

    // 11. Strategic Collaboration Sequence (Section 10)
    gsap.from('.collaboration-headline', {
        scrollTrigger: {
            trigger: '.collaboration-interface',
            start: 'top 80%',
        },
        opacity: 0,
        y: 40,
        duration: 1.5,
        ease: 'power3.out'
    });

    gsap.from('.collaboration-identity > *', {
        scrollTrigger: {
            trigger: '.collaboration-identity',
            start: 'top 85%',
        },
        opacity: 0,
        y: 20,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out'
    });

    gsap.from('.collaboration-form-area', {
        scrollTrigger: {
            trigger: '.collaboration-form-area',
            start: 'top 85%',
        },
        opacity: 0,
        x: 20,
        duration: 1.2,
        ease: 'power3.out'
    });

    // 12. Navigation Jump Logic
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            lenis.scrollTo(targetId, { offset: -40 });
        });
    });

    lucide.createIcons();
    ScrollTrigger.refresh();
});
