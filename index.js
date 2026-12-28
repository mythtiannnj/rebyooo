/* ================= Dashboard: index.js ================= */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    // Shared UI
    if (window.initTheme) window.initTheme();
    if (window.initDrawer) window.initDrawer();

    // Dashboard-only logic
    const welcomeName = document.getElementById('welcomeName');
    if (welcomeName) {
      // Could pull from localStorage in the future
      welcomeName.textContent = localStorage.getItem('ansc-user') || 'BSAAE 1B';
    }
  });
})();