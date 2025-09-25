const header = document.querySelector('.site-header');
function updateHeaderShade(){
  if (!header) return;
  const y = window.scrollY || 0;
  header.classList.toggle('is-dark', y > 10);
  document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
}
window.addEventListener('scroll', updateHeaderShade, { passive:true });
window.addEventListener('resize', updateHeaderShade);
window.addEventListener('orientationchange', updateHeaderShade);
document.addEventListener('DOMContentLoaded', updateHeaderShade);
window.addEventListener('load', updateHeaderShade);


const navToggle  = document.querySelector('[data-nav-toggle]');
const navPanel   = document.querySelector('[data-nav]');
const navOverlay = document.querySelector('[data-nav-overlay]');

function openMenu(){
  if (!navPanel) return;
  navPanel.classList.add('is-open');
  document.body.classList.add('menu-open');
  navToggle?.setAttribute('aria-expanded','true');
  if (navOverlay){
    navOverlay.hidden = false;
    requestAnimationFrame(()=> navOverlay.classList.add('is-visible'));
  }
}
function closeMenu(){
  if (!navPanel) return;
  navPanel.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  navToggle?.setAttribute('aria-expanded','false');
  if (navOverlay){
    navOverlay.classList.remove('is-visible');
    navOverlay.addEventListener('transitionend', ()=>{ navOverlay.hidden = true; }, { once:true });
  }
}
navToggle?.addEventListener('click', ()=>{
  const opened = navPanel.classList.contains('is-open');
  opened ? closeMenu() : openMenu();
});
navOverlay?.addEventListener('click', closeMenu);
document.addEventListener('keydown', e=>{
  if (e.key === 'Escape' && navPanel?.classList.contains('is-open')) closeMenu();
});
window.addEventListener('resize', ()=>{
  if (window.innerWidth > 768 && navPanel?.classList.contains('is-open')) closeMenu();
});
