// ============================================
// Portfolio JavaScript - Animations & Interactivity
// ============================================

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    observeElements();
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function observeElements() {
    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => {
        if (!section.classList.contains('visible')) {
            observer.observe(section);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    observeElements();
    addStaggerAnimations();
    setupParallax();
    setupSmoothScroll();
});

function addStaggerAnimations() {
    const skillItems = document.querySelectorAll('.skill-item');
    const aboutCards = document.querySelectorAll('.about-card');
    const educationItems = document.querySelectorAll('.education-item');
    const certCards = document.querySelectorAll('.cert-card');

    [skillItems, aboutCards, educationItems, certCards].forEach((items) => {
        items.forEach((item, index) => {
            item.classList.add('stagger-item');
            item.style.animationDelay = `${index * 0.1}s`;
        });
    });
}

function setupParallax() {
    const heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`;
    });
}

function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

const buttons = document.querySelectorAll('.btn');
buttons.forEach((button) => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.pointerEvents = 'none';
        ripple.classList.add('ripple');
        const existingRipple = this.querySelector('.ripple');
        if (existingRipple) existingRipple.remove();
        this.appendChild(ripple);
    });
});

const cards = document.querySelectorAll('.about-card, .project-card, .cert-card');
cards.forEach((card) => {
    card.addEventListener('mouseenter', function() { this.style.transform = 'translateY(-8px)'; });
    card.addEventListener('mouseleave', function() { this.style.transform = 'translateY(0)'; });
});

const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach((item) => {
    item.addEventListener('mouseenter', function() { this.style.transform = 'translateY(-2px)'; });
    item.addEventListener('mouseleave', function() { this.style.transform = 'translateY(0)'; });
});

const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach((icon) => {
    icon.addEventListener('mouseenter', function() { this.style.transform = 'scale(1.25) translateY(-8px)'; });
    icon.addEventListener('mouseleave', function() { this.style.transform = 'scale(1) translateY(0)'; });
});

const badges = document.querySelectorAll('.badge');
badges.forEach((badge) => {
    badge.addEventListener('mouseenter', function() { this.style.transform = 'scale(1.1)'; });
    badge.addEventListener('mouseleave', function() { this.style.transform = 'scale(1)'; });
});

const navBrand = document.querySelector('.nav-brand');
const footerBrand = document.querySelector('.footer-brand');

if (navBrand) {
    navBrand.addEventListener('mouseenter', function() {
        const logo = this.querySelector('.logo');
        if (logo) logo.style.transform = 'scale(1.25) rotate(12deg)';
    });
    navBrand.addEventListener('mouseleave', function() {
        const logo = this.querySelector('.logo');
        if (logo) logo.style.transform = 'scale(1) rotate(0)';
    });
}

if (footerBrand) {
    footerBrand.addEventListener('mouseenter', function() {
        const logo = this.querySelector('.logo');
        if (logo) logo.style.transform = 'scale(1.25) rotate(12deg)';
    });
    footerBrand.addEventListener('mouseleave', function() {
        const logo = this.querySelector('.logo');
        if (logo) logo.style.transform = 'scale(1) rotate(0)';
    });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

function setupResponsiveMenu() {
    if (window.innerWidth <= 768) {
        // Mobile-specific code
    }
}

window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroButtons = document.querySelector('.hero-buttons');

    if (heroTitle) heroTitle.style.animation = 'slideInFromBottom 1s cubic-bezier(0.23, 1, 0.32, 1)';
    if (heroDescription) {
        heroDescription.style.animation = 'slideInFromBottom 1s cubic-bezier(0.23, 1, 0.32, 1) 0.2s forwards';
        heroDescription.style.opacity = '0';
    }
    if (heroButtons) {
        heroButtons.style.animation = 'slideInFromBottom 1s cubic-bezier(0.23, 1, 0.32, 1) 0.3s forwards';
        heroButtons.style.opacity = '0';
    }
});

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => { clearTimeout(timeout); func(...args); };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function getScrollPosition() {
    return window.scrollY || document.documentElement.scrollTop;
}

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 && rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { setupResponsiveMenu(); });
} else {
    setupResponsiveMenu();
}

// ============================================
// Skills Globe - Earth Rotation + Drag
// ============================================

const globeSkills = [
  { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Java", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "C", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
  { name: "C++", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "HTML5", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "PHP", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "MySQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Flask", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
  { name: "Bootstrap", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "VS Code", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Linux", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
];

const globeEl = document.getElementById("globe");

if (globeEl) {
  const R = 130;
const cx = 210, cy = 150;

  const globeDots = globeSkills.map((skill, i) => {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const y = 1 - (i / (globeSkills.length - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const el = document.createElement("div");
    el.className = "skill-dot";
    el.innerHTML = `<img src="${skill.img}" alt="${skill.name}"><span class="tip">${skill.name}</span>`;
    globeEl.appendChild(el);

    return { el, baseX: x, baseY: y, baseZ: z };
  });

  let globeAngle = 0;
  let rotX = 0.3;
  let isDragging = false;
  let lastMouseX = 0, lastMouseY = 0;
  let velX = 0.003, velY = 0;

  // Cursor styles
  globeEl.style.cursor = 'grab';

  globeEl.addEventListener("mousedown", (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    globeEl.style.cursor = 'grabbing';
  });

  window.addEventListener("mousemove", (e) => {
    if (isDragging) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      velX = dx * 0.005;
      velY = dy * 0.005;
      globeAngle += velX;
      rotX += velY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    }
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
    globeEl.style.cursor = 'grab';
  });

  function animateGlobe() {
    if (!isDragging) {
      globeAngle += velX;
      velX *= 0.98;
      if (Math.abs(velX) < 0.003) velX = 0.003;
    }

    globeDots.forEach(dot => {
      const cosA = Math.cos(globeAngle);
      const sinA = Math.sin(globeAngle);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      let rx = dot.baseX * cosA + dot.baseZ * sinA;
      let ry = dot.baseY;
      let rz = -dot.baseX * sinA + dot.baseZ * cosA;

      let tx = rx;
      let ty = ry * cosX - rz * sinX;
      let tz = ry * sinX + rz * cosX;

      const perspective = 600 / (600 + tz * R);
      const px = cx + tx * R * perspective - 24;
      const py = cy + ty * R * perspective - 24;

      const depth = (tz + 1) / 2;
      const opacity = 0.2 + depth * 0.8;
      const scale = 0.6 + depth * 0.5;

      dot.el.style.left = px + "px";
      dot.el.style.top = py + "px";
      dot.el.style.opacity = opacity;
      dot.el.style.transform = `scale(${scale})`;
      dot.el.style.zIndex = Math.round(depth * 100);
    });

    requestAnimationFrame(animateGlobe);
  }

  animateGlobe();
}

console.log('Portfolio loaded successfully!');