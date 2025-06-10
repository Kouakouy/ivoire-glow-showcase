
// Initialisation avancée avec Three.js et GSAP
gsap.registerPlugin(ScrollTrigger);

// Variables globales pour les effets 3D
let scene, camera, renderer, particles, mouse, raycaster;
let mouseX = 0, mouseY = 0;

// Configuration du loading futuriste
document.addEventListener('DOMContentLoaded', function() {
    // Initialisation des effets 3D
    init3DEffects();
    
    // Animation de chargement cyberpunk
    initCyberpunkLoader();
    
    // Animations GSAP avancées
    initAdvancedAnimations();
    
    // Effets de particules
    createParticleSystem();
    
    // Système de curseur personnalisé
    initCustomCursor();
    
    // Effets sonores (simulation)
    initSoundEffects();
    
    // Surveillance des performances
    initPerformanceMonitor();
});

// Initialisation des effets 3D avec Three.js
function init3DEffects() {
    // Configuration de la scène 3D
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    
    // Ajout du canvas en arrière-plan
    const canvas = renderer.domElement;
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.zIndex = '-1';
    canvas.style.pointerEvents = 'none';
    document.body.appendChild(canvas);
    
    // Création des particules 3D
    createFloatingGeometry();
    
    // Configuration de la caméra
    camera.position.z = 5;
    
    // Raycaster pour les interactions
    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();
    
    // Boucle d'animation
    animate3D();
}

// Création de géométries flottantes
function createFloatingGeometry() {
    const geometries = [
        new THREE.OctahedronGeometry(0.1),
        new THREE.TetrahedronGeometry(0.1),
        new THREE.IcosahedronGeometry(0.1)
    ];
    
    for (let i = 0; i < 50; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const material = new THREE.MeshBasicMaterial({
            color: i % 3 === 0 ? 0x00FFFF : i % 3 === 1 ? 0xFF6600 : 0x00FF41,
            wireframe: true,
            transparent: true,
            opacity: 0.6
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
        );
        
        mesh.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        
        scene.add(mesh);
    }
}

// Animation 3D
function animate3D() {
    requestAnimationFrame(animate3D);
    
    // Rotation des objets
    scene.children.forEach((child, index) => {
        if (child.isMesh) {
            child.rotation.x += 0.005 + index * 0.001;
            child.rotation.y += 0.003 + index * 0.001;
            child.position.y += Math.sin(Date.now() * 0.001 + index) * 0.001;
        }
    });
    
    // Mouvement de la caméra basé sur la souris
    camera.position.x += (mouseX * 0.0005 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 0.0005 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    
    renderer.render(scene, camera);
}

// Loader cyberpunk
function initCyberpunkLoader() {
    gsap.set("body", { overflow: "hidden" });
    
    // Création d'un loader personnalisé
    const loader = document.createElement('div');
    loader.id = 'cyberpunk-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <div class="logo-hexagon">
                    <i class="fas fa-globe-africa"></i>
                </div>
            </div>
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
            <div class="loading-text">INITIALISATION DU SYSTÈME QUANTIQUE...</div>
        </div>
    `;
    
    // Styles du loader
    const loaderStyle = document.createElement('style');
    loaderStyle.textContent = `
        #cyberpunk-loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #000000, #1a1a1a);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .loader-content {
            text-align: center;
            color: #00FFFF;
        }
        
        .loader-logo .logo-hexagon {
            width: 80px;
            height: 80px;
            background: linear-gradient(45deg, #FF6600, #00FFFF);
            clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 30px;
            font-size: 2rem;
            animation: loader-spin 2s linear infinite;
        }
        
        @keyframes loader-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        .loading-bar {
            width: 300px;
            height: 4px;
            background: rgba(0, 255, 255, 0.2);
            margin: 0 auto 20px;
            border-radius: 2px;
            overflow: hidden;
        }
        
        .loading-progress {
            height: 100%;
            background: linear-gradient(90deg, #00FFFF, #FF6600);
            width: 0%;
            border-radius: 2px;
        }
        
        .loading-text {
            font-family: 'Orbitron', monospace;
            font-size: 0.9rem;
            letter-spacing: 2px;
            opacity: 0.8;
        }
    `;
    
    document.head.appendChild(loaderStyle);
    document.body.appendChild(loader);
    
    // Animation du loader
    const tl = gsap.timeline();
    
    tl.to('.loading-progress', {
        width: '100%',
        duration: 3,
        ease: "power2.inOut"
    })
    .to('.loading-text', {
        text: "SYSTÈME PRÊT - BIENVENUE EN 2084",
        duration: 1
    })
    .to('#cyberpunk-loader', {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            loader.remove();
            loaderStyle.remove();
            gsap.set("body", { overflow: "auto" });
            startMainAnimations();
        }
    });
}

// Animations principales
function initAdvancedAnimations() {
    // Animation de la navbar avec effet de matérialisation
    gsap.fromTo("#navbar", 
        { y: -100, opacity: 0, rotationX: -90 }, 
        { y: 0, opacity: 1, rotationX: 0, duration: 1.5, ease: "back.out(1.7)" }
    );
}

function startMainAnimations() {
    // Animation du hero avec effets quantiques
    animateQuantumHero();
    
    // Configuration des animations au scroll
    setupQuantumScrollAnimations();
    
    // Animation des statistiques avec compteurs quantiques
    animateQuantumStats();
    
    // Navigation fluide avec effets de téléportation
    setupQuantumNavigation();
    
    // Effets de la navbar au scroll
    setupCyberNavbar();
    
    // Effets parallax avancés
    setupAdvancedParallax();
    
    // Interactions de hover avancées
    setupAdvancedHoverEffects();
}

// Animation du hero quantique
function animateQuantumHero() {
    const tl = gsap.timeline();
    
    // Animation du glitch effect sur le titre
    tl.fromTo(".title-line-future", {
        opacity: 0,
        y: 100,
        rotationY: -90,
        scale: 0.5
    }, {
        opacity: 1,
        y: 0,
        rotationY: 0,
        scale: 1,
        duration: 1.2,
        stagger: 0.3,
        ease: "back.out(1.7)"
    })
    .fromTo(".hero-subtitle-futuristic", {
        opacity: 0,
        x: -100
    }, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power2.out"
    }, "-=0.5")
    .fromTo(".btn-holographic", {
        opacity: 0,
        scale: 0,
        rotationY: 180
    }, {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)"
    }, "-=0.3");
    
    // Animation du globe rotatif
    gsap.fromTo(".rotating-globe", {
        opacity: 0,
        scale: 0,
        rotationY: -180
    }, {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 2,
        ease: "power2.out",
        delay: 0.5
    });
    
    // Animation des orbes flottantes
    gsap.fromTo(".floating-orb", {
        opacity: 0,
        scale: 0,
        y: 100
    }, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "elastic.out(1, 0.5)",
        delay: 1
    });
}

// Animations au scroll quantiques
function setupQuantumScrollAnimations() {
    // Animation des titres avec effet de matérialisation
    gsap.utils.toArray(".section-title-futuristic").forEach(title => {
        gsap.fromTo(title, {
            opacity: 0,
            scale: 0.5,
            rotationY: -90
        }, {
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: 1.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        });
    });
    
    // Animation des cartes avec effet holographique
    gsap.utils.toArray(".futuristic-card").forEach((card, index) => {
        gsap.fromTo(card, {
            opacity: 0,
            y: 100,
            rotationX: -45,
            scale: 0.8
        }, {
            opacity: 1,
            y: 0,
            rotationX: 0,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });
    
    // Animation des cartes nature avec effet de scan
    gsap.utils.toArray(".nature-card-futuristic").forEach((card, index) => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
        
        tl.fromTo(card, {
            opacity: 0,
            y: 50,
            rotationY: -45
        }, {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 1,
            ease: "power2.out"
        })
        .fromTo(card.querySelector('.card-scanner'), {
            scaleX: 0
        }, {
            scaleX: 1,
            duration: 0.5,
            ease: "power2.inOut"
        }, "-=0.5");
    });
    
    // Animation du dashboard économique
    gsap.fromTo(".stats-dashboard", {
        opacity: 0,
        scale: 0.8,
        rotationY: -180
    }, {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 1.5,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: ".stats-dashboard",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });
    
    // Animation des pods de contact avec effet de téléportation
    gsap.utils.toArray(".contact-pod").forEach((pod, index) => {
        gsap.fromTo(pod, {
            opacity: 0,
            y: 100,
            scale: 0,
            rotationY: 180
        }, {
            opacity: 1,
            y: 0,
            scale: 1,
            rotationY: 0,
            duration: 1,
            delay: index * 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: pod,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });
}

// Animation des statistiques quantiques
function animateQuantumStats() {
    gsap.utils.toArray(".stat-number-quantum").forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        
        ScrollTrigger.create({
            trigger: stat,
            start: "top 80%",
            onEnter: () => {
                // Effet de comptage avec particules
                gsap.fromTo(stat, {
                    textContent: 0,
                    scale: 0.5,
                    rotationY: -180
                }, {
                    textContent: target,
                    scale: 1,
                    rotationY: 0,
                    duration: 2.5,
                    ease: "power2.out",
                    snap: { textContent: 1 },
                    onUpdate: function() {
                        stat.textContent = Math.ceil(stat.textContent);
                    }
                });
                
                // Effet de pulsation
                gsap.to(stat, {
                    textShadow: "0 0 30px #00FFFF, 0 0 40px #00FFFF",
                    duration: 0.5,
                    yoyo: true,
                    repeat: 3
                });
            }
        });
    });
    
    // Animation des barres de niveau
    gsap.utils.toArray(".level-bar").forEach(bar => {
        const level = bar.getAttribute('data-level');
        
        ScrollTrigger.create({
            trigger: bar,
            start: "top 80%",
            onEnter: () => {
                gsap.fromTo(bar, {
                    width: "0%",
                    background: "transparent"
                }, {
                    width: level + "%",
                    background: "linear-gradient(90deg, #FF6600, #FFB366)",
                    duration: 2,
                    ease: "power2.out"
                });
            }
        });
    });
}

// Navigation quantique
function setupQuantumNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                // Effet de téléportation
                gsap.to("body", {
                    opacity: 0.3,
                    duration: 0.2,
                    onComplete: () => {
                        gsap.to(window, {
                            duration: 1.5,
                            scrollTo: {
                                y: target,
                                offsetY: 100
                            },
                            ease: "power3.inOut",
                            onComplete: () => {
                                gsap.to("body", {
                                    opacity: 1,
                                    duration: 0.3
                                });
                            }
                        });
                    }
                });
            }
        });
    });
}

// Navbar cyberpunk
function setupCyberNavbar() {
    ScrollTrigger.create({
        start: "top -100",
        onUpdate: (self) => {
            if (self.direction === 1) {
                gsap.to("#navbar", { 
                    y: -100, 
                    duration: 0.3,
                    rotationX: -10 
                });
            } else {
                gsap.to("#navbar", { 
                    y: 0, 
                    duration: 0.3,
                    rotationX: 0 
                });
            }
        }
    });
    
    ScrollTrigger.create({
        start: "top -50",
        onEnter: () => {
            document.getElementById('navbar').classList.add('scrolled');
            gsap.to("#navbar", {
                backdropFilter: "blur(30px)",
                background: "rgba(0, 0, 0, 0.95)",
                duration: 0.5
            });
        },
        onLeaveBack: () => {
            document.getElementById('navbar').classList.remove('scrolled');
            gsap.to("#navbar", {
                backdropFilter: "blur(20px)",
                background: "rgba(0, 0, 0, 0.9)",
                duration: 0.5
            });
        }
    });
}

// Parallax avancé
function setupAdvancedParallax() {
    // Parallax pour les orbes flottantes
    gsap.utils.toArray(".floating-orb").forEach(orb => {
        gsap.to(orb, {
            yPercent: -50,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero-section-futuristic",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });
    
    // Parallax pour les particules d'écosystème
    gsap.utils.toArray(".eco-particles").forEach(particles => {
        gsap.to(particles, {
            yPercent: -30,
            xPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: particles,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });
    
    // Effet de distorsion sur les cartes
    gsap.utils.toArray(".futuristic-card").forEach(card => {
        gsap.to(card, {
            rotationY: 5,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });
}

// Effets de hover avancés
function setupAdvancedHoverEffects() {
    // Boutons holographiques
    document.querySelectorAll('.btn-holographic').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            gsap.to(this, { 
                scale: 1.1, 
                rotationY: 5,
                boxShadow: "0 0 40px #00FFFF",
                duration: 0.3,
                ease: "back.out(1.7)"
            });
            
            // Effet de particules
            createHoverParticles(this);
        });
        
        btn.addEventListener('mouseleave', function() {
            gsap.to(this, { 
                scale: 1, 
                rotationY: 0,
                boxShadow: "0 0 20px rgba(0, 255, 255, 0.3)",
                duration: 0.3 
            });
        });
    });
    
    // Cartes avec effet holographique
    document.querySelectorAll('.futuristic-card, .nature-card-futuristic, .contact-pod').forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, { 
                y: -20, 
                rotationY: 10,
                scale: 1.05,
                boxShadow: "0 30px 60px rgba(0, 255, 255, 0.4)",
                duration: 0.5,
                ease: "power2.out"
            });
            
            // Effet de scan
            const scanner = this.querySelector('.card-scanner, .pod-scanner');
            if (scanner) {
                gsap.fromTo(scanner, {
                    scaleX: 0,
                    opacity: 1
                }, {
                    scaleX: 1,
                    duration: 0.5,
                    ease: "power2.inOut"
                });
            }
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, { 
                y: 0, 
                rotationY: 0,
                scale: 1,
                boxShadow: "0 10px 30px rgba(0, 255, 255, 0.2)",
                duration: 0.5 
            });
        });
    });
    
    // Liens sociaux avec effet quantique
    document.querySelectorAll('.social-node').forEach(link => {
        link.addEventListener('mouseenter', function() {
            gsap.to(this, { 
                y: -10, 
                scale: 1.2, 
                rotationY: 180,
                duration: 0.4,
                ease: "back.out(1.7)"
            });
            
            // Effet d'ondes
            createQuantumWaves(this);
        });
        
        link.addEventListener('mouseleave', function() {
            gsap.to(this, { 
                y: 0, 
                scale: 1, 
                rotationY: 0,
                duration: 0.4 
            });
        });
    });
}

// Système de particules
function createParticleSystem() {
    const particleContainer = document.getElementById('particles-background');
    
    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.className = 'quantum-particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: ${i % 3 === 0 ? '#00FFFF' : i % 3 === 1 ? '#FF6600' : '#00FF41'};
            border-radius: 50%;
            box-shadow: 0 0 10px currentColor;
            pointer-events: none;
        `;
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        particleContainer.appendChild(particle);
        
        // Animation des particules
        gsap.to(particle, {
            y: "-100vh",
            duration: Math.random() * 10 + 5,
            repeat: -1,
            ease: "none",
            delay: Math.random() * 5
        });
        
        gsap.to(particle, {
            x: Math.random() * 200 - 100,
            duration: Math.random() * 5 + 3,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut"
        });
    }
}

// Création de particules au hover
function createHoverParticles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #00FFFF;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            box-shadow: 0 0 15px #00FFFF;
        `;
        
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        
        document.body.appendChild(particle);
        
        gsap.to(particle, {
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200,
            opacity: 0,
            scale: 0,
            duration: 1,
            ease: "power2.out",
            onComplete: () => particle.remove()
        });
    }
}

// Création d'ondes quantiques
function createQuantumWaves(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 3; i++) {
        const wave = document.createElement('div');
        wave.style.cssText = `
            position: fixed;
            width: 60px;
            height: 60px;
            border: 2px solid #00FFFF;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
        `;
        
        wave.style.left = rect.left + rect.width / 2 - 30 + 'px';
        wave.style.top = rect.top + rect.height / 2 - 30 + 'px';
        
        document.body.appendChild(wave);
        
        gsap.fromTo(wave, {
            scale: 0,
            opacity: 1
        }, {
            scale: 3,
            opacity: 0,
            duration: 1.5,
            delay: i * 0.3,
            ease: "power2.out",
            onComplete: () => wave.remove()
        });
    }
}

// Curseur personnalisé
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, #00FFFF, transparent);
        border: 1px solid #00FFFF;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
        transition: all 0.1s ease;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        gsap.to(cursor, {
            x: e.clientX - 10,
            y: e.clientY - 10,
            duration: 0.1
        });
    });
    
    // Effet sur les éléments interactifs
    document.querySelectorAll('a, button, .futuristic-card, .nature-card-futuristic').forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, {
                scale: 2,
                background: 'radial-gradient(circle, #FF6600, transparent)',
                borderColor: '#FF6600',
                duration: 0.2
            });
        });
        
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, {
                scale: 1,
                background: 'radial-gradient(circle, #00FFFF, transparent)',
                borderColor: '#00FFFF',
                duration: 0.2
            });
        });
    });
}

// Simulation d'effets sonores
function initSoundEffects() {
    // Simulation de bips cyberpunk lors des interactions
    document.querySelectorAll('.btn-holographic, .futuristic-link').forEach(el => {
        el.addEventListener('click', () => {
            // Ici on pourrait ajouter de vrais sons
            console.log('🔊 BEEP - Action quantique exécutée');
        });
        
        el.addEventListener('mouseenter', () => {
            console.log('🔊 CHIRP - Interface activée');
        });
    });
}

// Moniteur de performance
function initPerformanceMonitor() {
    let frameCount = 0;
    let lastTime = performance.now();
    
    function checkFPS() {
        frameCount++;
        const currentTime = performance.now();
        
        if (currentTime - lastTime >= 1000) {
            const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
            
            if (fps < 30) {
                // Réduire les effets si les performances sont faibles
                console.warn('⚠️ Performances faibles détectées, optimisation en cours...');
                optimizeEffects();
            }
            
            frameCount = 0;
            lastTime = currentTime;
        }
        
        requestAnimationFrame(checkFPS);
    }
    
    checkFPS();
}

// Optimisation des effets
function optimizeEffects() {
    // Réduire le nombre de particules
    const particles = document.querySelectorAll('.quantum-particle');
    particles.forEach((particle, index) => {
        if (index % 2 === 0) {
            particle.style.display = 'none';
        }
    });
    
    // Simplifier les animations 3D
    if (renderer) {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
    }
}

// Gestion responsive
window.addEventListener('resize', () => {
    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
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
                scale: 0.9,
                duration: 0.8,
                ease: "power2.inOut",
                onComplete: () => {
                    window.location.href = href;
                }
            });
        });
    }
});

// Effet de glitch périodique sur le titre
setInterval(() => {
    const glitchElement = document.querySelector('.glitch');
    if (glitchElement) {
        gsap.to(glitchElement, {
            x: Math.random() * 4 - 2,
            y: Math.random() * 4 - 2,
            duration: 0.1,
            yoyo: true,
            repeat: 5,
            ease: "power2.inOut"
        });
    }
}, 15000);

// Console de bienvenue cyberpunk
console.log(`
╔═══════════════════════════════════════════╗
║           CÔTE D'IVOIRE 2084              ║
║        SYSTÈME QUANTIQUE ACTIVÉ          ║
║                                           ║
║  🌍 Nation Futuriste Initialisée         ║
║  🚀 Technologies Avancées: ACTIVES       ║
║  ⚡ Animations GSAP: OPTIMISÉES          ║
║  🔮 Effets 3D: OPÉRATIONNELS            ║
║                                           ║
║  Bienvenue dans le futur !               ║
╚═══════════════════════════════════════════╝
`);
