// ==========================================================================
// Wyatt Anderson Portfolio: main script
// ==========================================================================

// ---------- Color theme (dark / light) ----------
// All colors live in css/main.css as variables. Switching themes only changes
// the data-theme attribute on <html>, and the choice is remembered.

const themeButtons = document.querySelectorAll('.theme-button');
const THEME_FADE_MS = 300;
let themeFadeTimer;

function applyTheme(name, { animate = false } = {}) {
  const root = document.documentElement;
  if (animate) {
    // Fade every color together for the length of the switch
    root.classList.add('theme-changing');
    clearTimeout(themeFadeTimer);
    themeFadeTimer = setTimeout(() => root.classList.remove('theme-changing'), THEME_FADE_MS + 50);
  }
  root.dataset.theme = name;
  themeButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.themeChoice === name));
  });
  try {
    localStorage.setItem('theme', name);
  } catch (e) {
    // Storage can be unavailable (private browsing); the theme still applies.
  }
}

themeButtons.forEach((button) => {
  button.addEventListener('click', () => applyTheme(button.dataset.themeChoice, { animate: true }));
});

applyTheme(document.documentElement.dataset.theme || 'dark');

// ---------- Mobile menu ----------

const nav = document.getElementById('site-nav');
const menuToggle = document.querySelector('.menu-toggle');

const projectsItem = document.querySelector('.has-dropdown');
const projectsLink = projectsItem.querySelector(':scope > a');
const mobileMenuQuery = window.matchMedia('(max-width: 850px)');

function setSubmenuOpen(isOpen) {
  projectsItem.classList.toggle('submenu-open', isOpen);
  projectsLink.setAttribute('aria-expanded', String(isOpen));
}

function setMenuOpen(isOpen) {
  nav.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  if (!isOpen) setSubmenuOpen(false);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(!nav.classList.contains('menu-open'));
});

// In the mobile menu, "Projects" expands its links instead of jumping down the page
projectsLink.addEventListener('click', (event) => {
  if (!mobileMenuQuery.matches) return;
  event.preventDefault();
  setSubmenuOpen(!projectsItem.classList.contains('submenu-open'));
});

// Close the menu after choosing a link, or when tapping outside it
document.querySelectorAll('#nav-links a').forEach((link) => {
  if (link === projectsLink) return;
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('click', (event) => {
  if (!nav.contains(event.target)) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});

// ---------- Preloader ----------

const PRELOADER_DURATION_MS = 2000;

setTimeout(() => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  preloader.style.opacity = '0';
  preloader.style.pointerEvents = 'none';
}, PRELOADER_DURATION_MS);

// ---------- Footer year ----------

const currentYearElement = document.getElementById('current-year');
if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}
