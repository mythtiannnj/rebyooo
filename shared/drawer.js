/* ================= Shared: Hamburger Drawer ================= */
(function () {
  'use strict';

  window.initDrawer = function initDrawer() {
    const hamburger = document.getElementById('hamburger');
    const drawer = document.getElementById('drawer');
    const overlay = document.getElementById('overlay');
    if (!hamburger || !drawer) return;

    const toggle = (open) => {
      drawer.classList.toggle('open', open);
      overlay.classList.toggle('show', open);
    };

    hamburger.addEventListener('click', () =>
      toggle(!drawer.classList.contains('open'))
    );
    overlay.addEventListener('click', () => toggle(false));
    drawer.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => toggle(false))
    );
  };
})();