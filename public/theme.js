/* ================= Theme Toggle (auto-init for all pages) ================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'bsaae-theme';

  function updateIcon(btn) {
    const icon = btn.querySelector('i');
    if (!icon) return;
    icon.className = document.body.classList.contains('dark')
      ? 'fa-solid fa-sun'
      : 'fa-solid fa-moon';
  }

  function applySavedTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark') document.body.classList.add('dark');
  }

  function initTheme() {
    applySavedTheme();

    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    updateIcon(btn);

    // Avoid attaching duplicate listeners if called twice
    if (btn.dataset.themeBound === '1') return;
    btn.dataset.themeBound = '1';

    btn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
      updateIcon(btn);
    });
  }

  /* Expose globally (for backward compatibility / manual calls) */
  window.initTheme = initTheme;

  /* Auto-run on every page that includes this script */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
  } else {
    initTheme();
  }
})();