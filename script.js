// Nav background on scroll
const nav = document.getElementById('nav');
const applyNavState = () => {
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else if (!nav.classList.contains('force-solid')) nav.classList.remove('scrolled');
};
window.addEventListener('scroll', applyNavState, { passive: true });
applyNavState();

// ---------- Mobile menu ----------
const burger = document.querySelector('.nav-burger');
const navLinks = document.querySelector('.nav-links');
let lockedScrollY = 0;

// Robust scroll lock: overflow:hidden alone doesn't work reliably on iOS Safari,
// so we pin the body in place instead and restore scroll position on close.
function lockScroll(){
  lockedScrollY = window.scrollY;
  document.body.style.position = 'fixed';
  document.body.style.top = `-${lockedScrollY}px`;
  document.body.style.left = '0';
  document.body.style.right = '0';
  document.body.style.width = '100%';
}
function unlockScroll(){
  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.left = '';
  document.body.style.right = '';
  document.body.style.width = '';
  window.scrollTo(0, lockedScrollY);
}

function closeMenu(){
  burger.classList.remove('open');
  navLinks.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  unlockScroll();
}

function openMenu(){
  burger.classList.add('open');
  navLinks.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
  lockScroll();
}

function toggleMenu(){
  const isOpen = navLinks.classList.contains('open');
  if (isOpen) closeMenu(); else openMenu();
}

if (burger && navLinks) {
  burger.addEventListener('click', toggleMenu);

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && navLinks.classList.contains('open')) closeMenu();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
  });
}

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in-view'));
}
