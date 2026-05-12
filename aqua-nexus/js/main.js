/* =============================================
   AQUA NEXUS — Main JS
   ============================================= */

// Nav scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu
function toggleMenu() {
  const m = document.getElementById('navMobile');
  if (m) m.classList.toggle('open');
}

// Mark active nav link
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});

// Animate numbers on scroll
function animateCounter(el, target, suffix = '') {
  const duration = 1500;
  const start = performance.now();
  const initial = 0;
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(initial + (target - initial) * ease);
    el.textContent = value.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const s1 = document.getElementById('stat1');
      const s2 = document.getElementById('stat2');
      const s3 = document.getElementById('stat3');
      const s4 = document.getElementById('stat4');
      if (s1) animateCounter(s1, 1450, '');
      if (s2) animateCounter(s2, 980, '');
      if (s3) animateCounter(s3, 32, '%');
      if (s4) animateCounter(s4, 198, '');
      observer.disconnect();
    }
  });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
  const statsRow = document.querySelector('.stats-row');
  if (statsRow) observer.observe(statsRow);
});
