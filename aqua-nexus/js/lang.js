/* =============================================
   AQUA NEXUS — Language Toggle (EN / KN)
   ============================================= */

let currentLang = localStorage.getItem('aq_lang') || 'en';

function toggleLang() {
  currentLang = currentLang === 'en' ? 'kn' : 'en';
  localStorage.setItem('aq_lang', currentLang);
  applyLang();
}

function applyLang() {
  const btn = document.getElementById('langToggle');
  if (btn) btn.textContent = currentLang === 'en' ? 'ಕನ್ನಡ' : 'English';

  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute('data-' + currentLang);
    if (text) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.textContent = text;
      }
    }
  });

  // Update html lang attribute
  document.documentElement.lang = currentLang === 'kn' ? 'kn' : 'en';
}

document.addEventListener('DOMContentLoaded', applyLang);
