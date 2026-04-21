// main.js — Portfolio JavaScript

// ============================================================
// Hamburger menu toggle (Requirement 8.5, 10.2, 10.4)
// ============================================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// Close menu when any nav link is clicked
navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ============================================================
// Fade-in IntersectionObserver (Requirement 11.1, 11.2)
// ============================================================
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.fade-in').forEach((el) => fadeObserver.observe(el));

// ============================================================
// Scroll Indicator click → smooth scroll to #about (Requirement 1.6)
// ============================================================
const scrollIndicator = document.querySelector('.scroll-indicator');
const aboutSection = document.getElementById('about');

if (scrollIndicator && aboutSection) {
  scrollIndicator.addEventListener('click', () => {
    aboutSection.scrollIntoView({ behavior: 'smooth' });
  });
}

// ============================================================
// Smooth scroll on nav link click (Requirement 8.3)
// ============================================================
navMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ============================================================
// Active nav link highlighting via IntersectionObserver (Requirement 8.4)
// ============================================================
const navLinks = navMenu.querySelectorAll('a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const activeLink = navMenu.querySelector(`a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('section[id]').forEach((section) => {
  sectionObserver.observe(section);
});
