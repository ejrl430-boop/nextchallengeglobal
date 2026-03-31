document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // ── SAFEGUARD ────────────────────────────────────────────────────
    document.querySelector(".hero").style.opacity = "1";
    const heroLeftEl = document.querySelector(".hero-left");
    if (heroLeftEl) heroLeftEl.style.opacity = "1";

    // ── MOBILE MENU ──────────────────────────────────────────────────
    const header = document.querySelector('.header');
    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            header.classList.toggle('nav-active');
            if(header.classList.contains('nav-active')) {
                document.body.style.overflow = "hidden"; // Prevent background scrolling
            } else {
                document.body.style.overflow = "";
            }
        });
    }

    // ── HEADER SCROLL STATE ──────────────────────────────────────────
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ── DISABLE SCROLL ───────────────────────────────────────────────
    document.body.style.overflow = "hidden";

    // ── INITIAL STATES ───────────────────────────────────────────────
    gsap.set(".intro-text .line-inner", { yPercent: 110, opacity: 1 });
    gsap.set("#intro-logos", { autoAlpha: 0, scale: 0.92 });

    // Hero content initial states
    gsap.set(".hero-branding", { autoAlpha: 0, y: -15 });
    gsap.set(".hero-title",    { autoAlpha: 0, y: 30 });
    gsap.set(".hero-desc",     { autoAlpha: 0, y: 20 });
    gsap.set(".hero-cta",      { autoAlpha: 0, y: 15 });
    
    // Dynamic Hero BG initial state
    gsap.set(".hero-bg", { 
        autoAlpha: 0,
        scale: 1.1,
        transformOrigin: "center right"
    });
    
    gsap.set(".header", { autoAlpha: 0, y: -20 });

    // ── MASTER TIMELINE ──────────────────────────────────────────────
    const introTl = gsap.timeline({
        onComplete: () => {
            document.body.style.overflow = "";
            const overlay = document.querySelector("#intro-overlay");
            if (overlay) overlay.style.display = "none";
            document.querySelector(".header").classList.add("active");
        }
    });

    introTl
        // PHASE 1: Headline text slides up
        .to(".intro-text .line-inner", {
            yPercent: 0, duration: 0.9, stagger: 0.18, ease: "power4.out"
        }, "+=0.1")
        .to(".intro-text .line-inner", {
            yPercent: -110, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power4.in"
        }, "+=0.8")

        // PHASE 2: Logos fade in/out
        .to("#intro-logos", { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power3.out" })
        .to("#intro-logos", { autoAlpha: 0, scale: 1.1, duration: 0.45, ease: "power3.in" }, "+=0.7")

        // PHASE 3: Overlay fades & Hero Reveal
        .to("#intro-overlay", { autoAlpha: 0, duration: 0.7, ease: "power2.out" }, "-=0.1")
        
        // Hero BG: Fade and scale down smoothly
        .to(".hero-bg", {
            autoAlpha: 1,
            scale: 1,
            duration: 2,
            ease: "power2.out"
        }, "-=0.5")

        // Reveal header and left content
        .to(".header", { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=1.2")
        .from(".gnb li", { autoAlpha: 0, y: -10, duration: 0.5, stagger: 0.1, ease: "power2.out" }, "-=0.8")
        .to(".hero-branding", { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=1.1")
        .to(".hero-title",    { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=1")
        .to(".hero-desc",     { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.9");

    // ── SCROLL PARALLAX ─────────────────────────────────────────────
    ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        animation: gsap.timeline()
            .to(".hero-bg", { yPercent: 12, ease: "none" })
            .to(".hero-left", { y: -50, ease: "none" }, "<")
    });



    // Fade in sections
    const sections = gsap.utils.toArray("section, .cta-section");
    sections.forEach((sec) => {
        gsap.from(sec, {
            scrollTrigger: {
                trigger: sec,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });
    
    // Smooth scrolling for navigation
    document.querySelectorAll('.gnb a, .logo-wrap').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return window.scrollTo({ top: 0, behavior: 'smooth' });
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            // Close mobile menu if open
            header.classList.remove('nav-active');
            document.body.style.overflow = "";
            
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        });
    });

    // Business item click to expand overlay
    const bizItems = document.querySelectorAll('.biz-item');
    bizItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from others
            bizItems.forEach(other => {
                if(other !== item) other.classList.remove('active');
            });
            // Toggle active on clicked item
            item.classList.toggle('active');
        });
    });
});
