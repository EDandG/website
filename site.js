/* ED&G™ website: page interactions (no tracking, no cookies, no network calls) */
(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');
  const nav = document.getElementById('nav');
  const setNav = () => nav.classList.toggle('solid', scrollY > 10);
  addEventListener('scroll', setNav, { passive: true }); setNav();
  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 });
  els.forEach((e) => io.observe(e));
})();
