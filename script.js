const nav = document.querySelector('nav');
const themeToggle = document.querySelector('.theme-toggle');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelectorAll('nav ul li a');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const revealElements = document.querySelectorAll('.scroll-reveal');
const toast = document.querySelector('.toast');

const text = [
  'Frontend Developer',
  'React Developer',
  'Next.js Developer'
];

let count = 0;
let index = 0;
let current = '';
let letter = '';

function handleScroll() {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

function openMobileNav() {
  nav.classList.toggle('nav-open');
}

function closeMobileNav() {
  nav.classList.remove('nav-open');
}

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  themeToggle.textContent = isLight ? '🌙' : '☀️';
  localStorage.setItem('portfolio-theme', theme);
}

function initTheme() {
  const savedTheme = localStorage.getItem('portfolio-theme');
  const preferredTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  applyTheme(savedTheme || preferredTheme);
}

function initFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      projectCards.forEach((card) => {
        const category = card.dataset.category;
        card.style.display = filter === 'all' || category === filter ? 'flex' : 'none';
      });
    });
  });
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2400);
}

function initProjectButtons() {
  const projectButtons = document.querySelectorAll('.project-button');

  projectButtons.forEach((button) => {
    button.addEventListener('click', () => {
      showToast('This project is coming soon! Stay tuned.');
    });
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function initTypingEffect() {
  function type() {
    if (count === text.length) {
      count = 0;
    }

    current = text[count];
    letter = current.slice(0, ++index);
    document.querySelector('.hero-left h2').textContent = letter;

    if (letter.length === current.length) {
      count++;
      index = 0;
      setTimeout(type, 1500);
    } else {
      setTimeout(type, 100);
    }
  }

  type();
}

function initHeroParallax() {
  const heroLeft = document.querySelector('.hero-left');
  if (!heroLeft) return;

  const maxTilt = 8;

  heroLeft.addEventListener('mousemove', (event) => {
    const bounds = heroLeft.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    heroLeft.style.transform = `rotateY(${x * maxTilt}deg) rotateX(${ -y * maxTilt}deg)`;
  });

  heroLeft.addEventListener('mouseleave', () => {
    heroLeft.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

function initParticles() {
  const container = document.querySelector('#particles-container');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  container.appendChild(canvas);

  const particles = [];
  const particleCount = 100;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: 1 + Math.random() * 2.5,
      alpha: 0.1 + Math.random() * 0.25,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4
    };
  }

  function createParticles() {
    particles.length = 0;
    for (let i = 0; i < particleCount; i += 1) {
      particles.push(createParticle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -20 || particle.x > canvas.width + 20) {
        particle.x = Math.random() * canvas.width;
      }
      if (particle.y < -20 || particle.y > canvas.height + 20) {
        particle.y = Math.random() * canvas.height;
      }

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      const hue = 45 + Math.sin(particle.x * 0.005 + particle.y * 0.01) * 15;
      ctx.fillStyle = `hsla(${hue}, 90%, 65%, ${particle.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }

  resize();
  createParticles();
  animate();
  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
}

navToggle.addEventListener('click', openMobileNav);
navLinks.forEach((link) => link.addEventListener('click', closeMobileNav));

themeToggle.addEventListener('click', () => {
  const currentTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
  applyTheme(currentTheme);
});

window.addEventListener('scroll', handleScroll);
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFilters();
  initProjectButtons();
  initScrollReveal();
  initTypingEffect();
  initHeroParallax();
  initParticles();
  handleScroll();
}); 