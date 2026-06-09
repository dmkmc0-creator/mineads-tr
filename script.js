// ===================================
// MINEADS PREMIUM JAVASCRIPT
// ===================================

(function () {
    'use strict';

    // ======= PARTICLES =======
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrame;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5 + 0.3,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: -Math.random() * 0.5 - 0.2,
            life: 1,
            decay: Math.random() * 0.003 + 0.001,
            color: Math.random() > 0.7 ? '#FFB800' : '#ffffff',
        };
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < 80; i++) {
            const p = createParticle();
            p.life = Math.random();
            particles.push(p);
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.life -= p.decay;
            if (p.life <= 0 || p.y < -10) {
                particles[i] = createParticle();
                particles[i].y = canvas.height + 10;
            }
            ctx.save();
            ctx.globalAlpha = p.life * 0.5;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = p.color === '#FFB800' ? 6 : 0;
            ctx.shadowColor = '#FFB800';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        animFrame = requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    // ======= CURSOR GLOW =======
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }

    // ======= NAVBAR SCROLL =======
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // ======= HAMBURGER MENU =======
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const spans = hamburger.querySelectorAll('span');
            const isOpen = navLinks.classList.contains('open');
            spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
            spans[1].style.opacity = isOpen ? '0' : '';
            spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
        });
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => navLinks.classList.remove('open'));
        });
    }

    // ======= REVEAL ON SCROLL =======
    function initReveal() {
        const els = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, idx) => {
                if (entry.isIntersecting) {
                    // Stagger within groups
                    const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
                    const delay = siblings.indexOf(entry.target) * 80;
                    setTimeout(() => entry.target.classList.add('visible'), delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        els.forEach(el => observer.observe(el));
    }
    initReveal();

    // ======= COUNTER ANIMATION =======
    function animateCounter(el) {
        const target = parseInt(el.dataset.target);
        const duration = 1800;
        const start = performance.now();
        function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target;
        }
        requestAnimationFrame(tick);
    }

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                document.querySelectorAll('.stat-number[data-target]').forEach(el => animateCounter(el));
                observer.disconnect();
            }
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // ======= PRICING TABS =======
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const target = document.getElementById('content-' + btn.dataset.tab);
            if (target) {
                target.classList.add('active');
                // Re-trigger reveals within newly visible tab
                target.querySelectorAll('.reveal:not(.visible)').forEach((el, i) => {
                    setTimeout(() => el.classList.add('visible'), i * 100);
                });
            }
        });
    });

    // ======= FAQ ACCORDION =======
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        });
    });

    // ======= SMOOTH ANCHOR SCROLL =======
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const href = a.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ======= TILT EFFECT ON CARDS =======
    document.querySelectorAll('.service-card, .pricing-card, .step-content').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const rotX = (-y / rect.height) * 6;
            const rotY = (x / rect.width) * 6;
            card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ======= GLITCH TEXT EFFECT ON LOGO =======
    const logoText = document.querySelector('.logo-text');
    if (logoText) {
        let glitchTimer;
        logoText.addEventListener('mouseenter', () => {
            let count = 0;
            const chars = 'MineADS'.split('');
            glitchTimer = setInterval(() => {
                if (count > 6) { logoText.innerHTML = 'Mine<span class="logo-accent">ADS</span>'; clearInterval(glitchTimer); return; }
                logoText.innerHTML = chars.map((c, i) =>
                    i < count ? c : String.fromCharCode(33 + Math.floor(Math.random() * 93))
                ).join('').replace(/ADS$/, '<span class="logo-accent">ADS</span>');
                count++;
            }, 60);
        });
        logoText.addEventListener('mouseleave', () => clearInterval(glitchTimer));
    }

    // ======= NAVBAR ACTIVE LINK =======
    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link[href^="#"]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
        });
        navLinkEls.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + current) link.style.color = '#FFB800';
        });
    }, { passive: true });

})();
