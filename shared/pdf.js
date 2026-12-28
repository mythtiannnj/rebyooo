/* ================= Shared: Download PDF ================= */
(function () {
  'use strict';

  window.downloadReviewerPDF = function downloadReviewerPDF() {
    const originalTitle = document.title;
    document.title = 'BSAAE 1B - Animal Science Reviewer';
    document.body.classList.add('printing');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing');
      document.title = originalTitle;
    }, 500);
  };
})();