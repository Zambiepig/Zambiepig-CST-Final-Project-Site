/* ===================================================
   Devon Smith Jr.
   MOC GYM — main.js
   Handles: navbar scroll effect, hamburger menu, scroll-based fade-in animations
   =================================================== */

// ---- VARIABLES ----
const navbar = document.querySelector('.navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
let lastScrollY = 0;

// ---- NAVBAR SCROLL EFFECT ----
function handleNavbarScroll() {
  const currentScrollY = window.scrollY;

  if (currentScrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScrollY = currentScrollY;
}

// ---- HAMBURGER MENU ----
function toggleMobileMenu() {
  navLinks.classList.toggle('open');
}

// ---- FADE-IN ON SCROLL (Intersection Observer) ----
function initScrollAnimations() {
  // Array of selectors to animate
  const animatableSelectors = [
    '.program-card',
    '.staff-card',
    '.plan-pill',
    '.tracker-card',
    '.mission-text',
    '.mission-visual',
    '.stat'
  ];

  // Build a flat array of all target elements
  const targets = [];
  for (let i = 0; i < animatableSelectors.length; i++) {
    const elements = document.querySelectorAll(animatableSelectors[i]);
    elements.forEach(function(el) {
      targets.push(el);
    });
  }

  // Set initial hidden state on all targets using a loop
  for (let i = 0; i < targets.length; i++) {
    targets[i].style.opacity = '0';
    targets[i].style.transform = 'translateY(28px)';
    targets[i].style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    targets[i].dataset.delay = (i % 4) * 80; // stagger delay per row
  }

  const observer = new IntersectionObserver(
    function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay) || 0;
          setTimeout(function() {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  for (let i = 0; i < targets.length; i++) {
    observer.observe(targets[i]);
  }
}

// ---- SET CURRENT YEAR IN FOOTER ----
function setFooterYear() {
  const copyEls = document.querySelectorAll('.footer-copy');
  copyEls.forEach(function(el) {
    el.textContent = el.textContent.replace('2025', new Date().getFullYear());
  });
}

// ---- ACTIVE NAV LINK HIGHLIGHT ----
function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-links a');

  links.forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else if (currentPage === '' && href === 'index.html') {
      link.classList.add('active');
    }
  });
}

// ---- EVENT LISTENERS ----
window.addEventListener('scroll', handleNavbarScroll, { passive: true });

if (hamburger) {
  hamburger.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu when a link is clicked
if (navLinks) {
  navLinks.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
    }
  });
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', function() {
  initScrollAnimations();
  setFooterYear();
  highlightActiveNavLink();
  handleNavbarScroll(); // run once on load
});