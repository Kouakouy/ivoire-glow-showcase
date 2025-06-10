
// Initialisation GSAP
gsap.registerPlugin(ScrollTrigger);

// Configuration du loading
document.addEventListener('DOMContentLoaded', function() {
    // Animation de chargement de la page
    gsap.set("body", { overflow: "hidden" });
    
    // Animation du logo et de la navbar
    gsap.fromTo("#navbar", 
        { y: -100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" }
    );

    // Animation du héro
    animateHero();
    
    // Animations au scroll
    setupScrollAnimations();
    
    // Animation des statistiques
    animateStats();
    
    // Navigation smooth scroll
    setupSmoothScroll();
    
    // Navbar scroll effect
    setupNavbarScroll();
    
    // Parallax effects
    setupParallax();
    
    // Permettre le scroll après les animations initiales
    gsap.set("body", { overflow: "auto", delay: 1 });
});

// Animation de la section héro
function animateHero() {
    const tl = gsap.timeline();
    
    // Animation des lignes de titre une par une
    tl.to(".title-line", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: "power2.out"
    })
    .to(".hero-subtitle", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.4")
    .to(".hero-buttons", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.4");

    // Animation de l'indicateur de scroll
    gsap.fromTo(".scroll-indicator", 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 2, ease: "power2.out" }
    );
}

// Configuration des animations au scroll
function setupScrollAnimations() {
    // Animation des titres de section
    gsap.utils.toArray(".section-title").forEach(title => {
        gsap.fromTo(title, 
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: title,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Animation des sous-titres
    gsap.utils.toArray(".section-subtitle").forEach(subtitle => {
        gsap.fromTo(subtitle, 
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: subtitle,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Animation des cartes de culture
    gsap.utils.toArray(".culture-card").forEach((card, index) => {
        gsap.fromTo(card, 
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                delay: index * 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Animation des cartes nature
    gsap.utils.toArray(".nature-card").forEach((card, index) => {
        gsap.fromTo(card, 
            { opacity: 0, y: 50, scale: 0.9 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                delay: index * 0.15,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Animation de l'image de culture
    gsap.fromTo(".culture-image", 
        { opacity: 0, x: 50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".culture-image",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Animation du contenu économie
    gsap.fromTo(".economy-content", 
        { opacity: 0, x: 50 },
        {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".economy-content",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Animation des éléments de contact
    gsap.utils.toArray(".contact-item").forEach((item, index) => {
        gsap.fromTo(item, 
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                delay: index * 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
}

// Animation des statistiques avec compteur
function animateStats() {
    gsap.utils.toArray(".stat-number").forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        
        ScrollTrigger.create({
            trigger: stat,
            start: "top 80%",
            onEnter: () => {
                gsap.fromTo(stat, 
                    { textContent: 0 },
                    {
                        textContent: target,
                        duration: 2,
                        ease: "power2.out",
                        snap: { textContent: 1 },
                        onUpdate: function() {
                            stat.textContent = Math.ceil(stat.textContent);
                        }
                    }
                );
            }
        });
    });

    // Animation des cartes de statistiques
    gsap.utils.toArray(".stat-item").forEach((item, index) => {
        gsap.fromTo(item, 
            { opacity: 0, scale: 0.8, y: 30 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.2,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
}

// Navigation smooth scroll
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: target,
                        offsetY: 80
                    },
                    ease: "power2.inOut"
                });
            }
        });
    });
}

// Effet de la navbar au scroll
function setupNavbarScroll() {
    ScrollTrigger.create({
        start: "top -80",
        onUpdate: (self) => {
            if (self.direction === 1) {
                // Scroll vers le bas
                gsap.to("#navbar", { y: -100, duration: 0.3 });
            } else {
                // Scroll vers le haut
                gsap.to("#navbar", { y: 0, duration: 0.3 });
            }
        }
    });

    // Ajouter classe scrolled
    ScrollTrigger.create({
        start: "top -50",
        onEnter: () => document.getElementById('navbar').classList.add('scrolled'),
        onLeaveBack: () => document.getElementById('navbar').classList.remove('scrolled')
    });
}

// Effets parallax
function setupParallax() {
    // Parallax pour la section héro
    gsap.to(".hero-section", {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // Parallax pour les images
    gsap.utils.toArray(".nature-image img").forEach(img => {
        gsap.to(img, {
            yPercent: -30,
            ease: "none",
            scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });
}

// Animations au hover pour les boutons
document.querySelectorAll('.btn-primary, .btn-outline-light').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        gsap.to(this, { scale: 1.05, duration: 0.3 });
    });
    
    btn.addEventListener('mouseleave', function() {
        gsap.to(this, { scale: 1, duration: 0.3 });
    });
});

// Animation des cartes au hover
document.querySelectorAll('.culture-card, .nature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        gsap.to(this, { 
            y: -10, 
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)", 
            duration: 0.3 
        });
    });
    
    card.addEventListener('mouseleave', function() {
        gsap.to(this, { 
            y: 0, 
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)", 
            duration: 0.3 
        });
    });
});

// Animation des liens sociaux
document.querySelectorAll('.social-links a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        gsap.to(this, { 
            y: -5, 
            scale: 1.1, 
            duration: 0.3,
            ease: "back.out(1.7)"
        });
    });
    
    link.addEventListener('mouseleave', function() {
        gsap.to(this, { 
            y: 0, 
            scale: 1, 
            duration: 0.3 
        });
    });
});

// Animation de l'indicateur de scroll
gsap.to(".scroll-arrow", {
    y: 10,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "power2.inOut"
});

// Gestion responsive
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Animation de sortie pour les liens
document.querySelectorAll('a').forEach(link => {
    if (link.hostname !== window.location.hostname) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.href;
            
            gsap.to('body', {
                opacity: 0,
                duration: 0.5,
                ease: "power2.inOut",
                onComplete: () => {
                    window.location.href = href;
                }
            });
        });
    }
});

console.log("🇨🇮 Site Côte d'Ivoire initialisé avec GSAP !");
