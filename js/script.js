
import * as THREE from 'three';

// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.classList.remove('open');
    });
});

// =====================================
// 2. NAVBAR SCROLL EFFECT
// =====================================

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// =====================================
// 3. ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll('main section[id]');

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    'active',
                    link.getAttribute('href') === `#${entry.target.id}`
                );
            });
        }
    });
}, {
    rootMargin: '-30% 0px -60% 0px'
});

sections.forEach(section => sectionObserver.observe(section));

// =====================================
// 4. SCROLL REVEAL ANIMATION
// =====================================

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(element => {
    revealObserver.observe(element);
});

// =====================================
// 5. CONTACT FORM TO WHATSAPP
// =====================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !phone || !message) {
        alert('Mohon lengkapi semua formulir!');
        return;
    }

    const whatsappNumber = '6281398404384';

    const whatsappMessage =
`Halo BOASH Water Park!

Saya ingin menghubungi pihak BOASH Water Park.

Nama: ${name}
Nomor Telepon: ${phone}

Pesan:
${message}

Terima kasih.`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
});

// =====================================
// 6. FOOTER YEAR
// =====================================

document.getElementById('year').textContent =
    new Date().getFullYear();

// =====================================
// 7. THREE.JS INTERACTIVE WATER PARTICLES
// =====================================

const threeContainer = document.getElementById('three-container');

if (threeContainer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

    let scene, camera, renderer;
    let particles;
    let animationFrame;
    let mouseX = 0;
    let mouseY = 0;

    const particleCount = 100;

    function initThree() {

        scene = new THREE.Scene();

        camera = new THREE.PerspectiveCamera(
            65,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );

        camera.position.z = 15;

        renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 1.5)
        );

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        threeContainer.appendChild(renderer.domElement);

        // PARTICLE GEOMETRY

        const geometry = new THREE.BufferGeometry();

        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {

            positions[i * 3] = (Math.random() - 0.5) * 35;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 15;

            colors[i * 3] = 0.4 + Math.random() * 0.5;
            colors[i * 3 + 1] = 0.7 + Math.random() * 0.3;
            colors[i * 3 + 2] = 1;
        }

        geometry.setAttribute(
            'position',
            new THREE.BufferAttribute(positions, 3)
        );

        geometry.setAttribute(
            'color',
            new THREE.BufferAttribute(colors, 3)
        );

        const material = new THREE.PointsMaterial({
            size: 0.09,
            transparent: true,
            opacity: 0.8,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        particles = new THREE.Points(geometry, material);

        scene.add(particles);

        animate();
    }

    // ANIMATION LOOP

    function animate() {

        animationFrame = requestAnimationFrame(animate);

        const positions = particles.geometry.attributes.position.array;

        for (let i = 0; i < particleCount; i++) {

            const index = i * 3;

            positions[index + 1] += 0.012;

            if (positions[index + 1] > 10) {
                positions[index + 1] = -10;
            }
        }

        particles.geometry.attributes.position.needsUpdate = true;

        particles.rotation.y += 0.0005;
        particles.rotation.x += 0.0002;

        // Mouse interaction

        particles.rotation.y += mouseX * 0.00002;
        particles.rotation.x += mouseY * 0.00002;

        renderer.render(scene, camera);
    }

    // MOUSE MOVEMENT

    window.addEventListener('mousemove', event => {

        mouseX = event.clientX - window.innerWidth / 2;
        mouseY = event.clientY - window.innerHeight / 2;

    }, { passive: true });

    // RESPONSIVE RESIZE

    window.addEventListener('resize', () => {

        if (!camera || !renderer) return;

        camera.aspect = window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    });

    // START THREE.JS

    try {
        initThree();
    } catch (error) {
        console.error('Three.js initialization failed:', error);
    }

    // CLEANUP

    window.addEventListener('pagehide', () => {
        cancelAnimationFrame(animationFrame);

        if (renderer) {
            renderer.dispose();
        }
    });
}

console.log('🌊 BOASH WATER PARK WEBSITE READY!');
