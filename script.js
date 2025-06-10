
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
    
    // Animations spéciales pour les nouvelles sections
    setupNewSectionsAnimations();
    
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

// Animations pour les nouvelles sections
function setupNewSectionsAnimations() {
    // Animation de la timeline d'histoire
    gsap.utils.toArray(".timeline-item").forEach((item, index) => {
        gsap.fromTo(item, 
            { opacity: 0, x: -30 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                delay: index * 0.3,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Animation de l'image d'histoire
    gsap.fromTo(".histoire-image", 
        { opacity: 0, scale: 0.8, rotationY: 15 },
        {
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".histoire-image",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Animation des cartes de gastronomie avec effet de rebond
    gsap.utils.toArray(".food-card").forEach((card, index) => {
        gsap.fromTo(card, 
            { opacity: 0, y: 100, rotation: 5 },
            {
                opacity: 1,
                y: 0,
                rotation: 0,
                duration: 1,
                delay: index * 0.2,
                ease: "elastic.out(1, 0.5)",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Animation des cartes d'attractions avec effet de zoom
    gsap.utils.toArray(".attraction-card").forEach((card, index) => {
        gsap.fromTo(card, 
            { opacity: 0, scale: 0.3, rotationX: 45 },
            {
                opacity: 1,
                scale: 1,
                rotationX: 0,
                duration: 1,
                delay: index * 0.2,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Animation spéciale pour les badges de caractéristiques
    gsap.utils.toArray(".feature-badge").forEach((badge, index) => {
        gsap.fromTo(badge, 
            { opacity: 0, scale: 0, rotation: 180 },
            {
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 0.6,
                delay: index * 0.1,
                ease: "back.out(2)",
                scrollTrigger: {
                    trigger: badge,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Animation morphing pour les icônes de contact
    gsap.utils.toArray(".contact-item i").forEach((icon, index) => {
        gsap.fromTo(icon, 
            { opacity: 0, scale: 0, rotation: 360 },
            {
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 1,
                delay: index * 0.2,
                ease: "elastic.out(1, 0.3)",
                scrollTrigger: {
                    trigger: icon,
                    start: "top 85%",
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

    // Animation des cartes de statistiques avec effet de pulsation
    gsap.utils.toArray(".stat-item").forEach((item, index) => {
        gsap.fromTo(item, 
            { opacity: 0, scale: 0.5, y: 50 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 1,
                delay: index * 0.3,
                ease: "elastic.out(1, 0.4)",
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Effet de pulsation continue
        gsap.to(item, {
            scale: 1.05,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            delay: index * 0.5
        });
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

// Effets parallax améliorés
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

    // Parallax pour les images avec différentes vitesses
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

    gsap.utils.toArray(".food-image img").forEach(img => {
        gsap.to(img, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    gsap.utils.toArray(".attraction-image img").forEach(img => {
        gsap.to(img, {
            yPercent: -25,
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

// Animations au hover améliorées pour les boutons
document.querySelectorAll('.btn-primary, .btn-outline-light').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        gsap.to(this, { 
            scale: 1.05, 
            duration: 0.3,
            ease: "power2.out"
        });
    });
    
    btn.addEventListener('mouseleave', function() {
        gsap.to(this, { 
            scale: 1, 
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

// Animation des cartes au hover avec effets 3D
document.querySelectorAll('.culture-card, .nature-card, .food-card, .attraction-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        gsap.to(this, { 
            y: -15, 
            rotationY: 5,
            rotationX: 5,
            boxShadow: "0 25px 50px rgba(0,0,0,0.2)", 
            duration: 0.4,
            ease: "power2.out"
        });
    });
    
    card.addEventListener('mouseleave', function() {
        gsap.to(this, { 
            y: 0, 
            rotationY: 0,
            rotationX: 0,
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)", 
            duration: 0.4,
            ease: "power2.out"
        });
    });
});

// Animation des liens sociaux avec effet de rebond
document.querySelectorAll('.social-links a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        gsap.to(this, { 
            y: -8, 
            scale: 1.2, 
            duration: 0.4,
            ease: "elastic.out(1, 0.3)"
        });
    });
    
    link.addEventListener('mouseleave', function() {
        gsap.to(this, { 
            y: 0, 
            scale: 1, 
            duration: 0.4,
            ease: "elastic.out(1, 0.3)"
        });
    });
});

// Animation de l'indicateur de scroll améliorée
gsap.to(".scroll-arrow", {
    y: 15,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power2.inOut"
});

// Animation des éléments de liste économie au hover
document.querySelectorAll('.economy-list li').forEach(item => {
    item.addEventListener('mouseenter', function() {
        gsap.to(this, {
            x: 15,
            duration: 0.3,
            ease: "power2.out"
        });
        
        gsap.to(this.querySelector('i'), {
            scale: 1.3,
            rotation: 360,
            duration: 0.5,
            ease: "power2.out"
        });
    });
    
    item.addEventListener('mouseleave', function() {
        gsap.to(this, {
            x: 0,
            duration: 0.3,
            ease: "power2.out"
        });
        
        gsap.to(this.querySelector('i'), {
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "power2.out"
        });
    });
});

// Gestion responsive
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Animation de sortie pour les liens externes
document.querySelectorAll('a').forEach(link => {
    if (link.hostname !== window.location.hostname && link.hostname !== '') {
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

// Effets spéciaux pour le scroll
let isScrolling = false;

window.addEventListener('scroll', () => {
    if (!isScrolling) {
        isScrolling = true;
        
        // Effet de particules pendant le scroll
        createScrollParticles();
        
        setTimeout(() => {
            isScrolling = false;
        }, 100);
    }
});

function createScrollParticles() {
    for (let i = 0; i < 3; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: linear-gradient(45deg, #FF8500, #009639);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
        `;
        
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = Math.random() * window.innerHeight + 'px';
        
        document.body.appendChild(particle);
        
        gsap.to(particle, {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            onComplete: () => {
                particle.remove();
            }
        });
    }
}

console.log("🇨🇮 Site Côte d'Ivoire amélioré avec animations avancées !");
