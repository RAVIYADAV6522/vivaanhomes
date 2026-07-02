// Nav background on scroll
const nav = document.getElementById('nav');
const applyNavState = () => {
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else if (!nav.classList.contains('force-solid')) nav.classList.remove('scrolled');
};
window.addEventListener('scroll', applyNavState, { passive: true });
applyNavState();

// Mobile burger — simple fallback: reveal links as a stacked list
const burger = document.querySelector('.nav-burger');
if (burger) {
  burger.addEventListener('click', () => {
    let links = document.querySelector('.nav-links');
    if (!links) return;
    const isOpen = links.style.display === 'flex';
    links.style.display = isOpen ? 'none' : 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'fixed';
    links.style.top = '72px';
    links.style.left = '0';
    links.style.right = '0';
    links.style.background = 'rgba(20,17,15,0.97)';
    links.style.padding = '24px 32px';
    links.style.gap = '20px';
  });
}
