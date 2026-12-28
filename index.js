/* ================= Dashboard: index.js ================= */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    if (window.initTheme) window.initTheme();
    if (window.initDrawer) window.initDrawer();

    const welcomeName = document.getElementById('welcomeName');
    if (welcomeName) {
      welcomeName.textContent = localStorage.getItem('bsaae-user') || 'BSAAE 1B';
    }
  });
})();