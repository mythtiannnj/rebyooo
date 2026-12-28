/* ================= Shared: Categorized Drawer ================= */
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

    // Subject accordion (Animal Science, Crop Science, Crop Protection)
    drawer.querySelectorAll('.subject-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.subject-group');
        group.classList.toggle('open');
      });
    });

    // Close drawer on link click
    drawer.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => toggle(false))
    );
  };
})();