/* ================= Shared: Theme Toggle ================= */
(function () {
  'use strict';

  function updateIcon(btn) {
    const icon = btn.querySelector('i');
    if (!icon) return;
    icon.className = document.body.classList.contains('dark')
      ? 'fa-solid fa-sun'
      : 'fa-solid fa-moon';
  }

  window.initTheme = function initTheme() {
    const saved = localStorage.getItem('bsaae-theme');
    if (saved === 'dark') document.body.classList.add('dark');

    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    updateIcon(btn);
    btn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('bsaae-theme', isDark ? 'dark' : 'light');
      updateIcon(btn);
    });
  };
})();