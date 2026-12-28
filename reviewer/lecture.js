/* ================= Reviewer: lecture.js ================= */
(function () {
  'use strict';

  const ALL = window.QUESTIONS || [];
  const state = { mode: 'review', current: 0, score: 0, answered: false };

  const viewArea = document.getElementById('viewArea');
  const resultCard = document.getElementById('resultCard');
  const tabReview = document.getElementById('tabReview');
  const tabQuiz = document.getElementById('tabQuiz');
  const downloadBtn = document.getElementById('downloadBtn');

  function init() {
    if (!viewArea) return;

    // Read URL param: ?mode=quiz | ?mode=review
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode') === 'quiz' ? 'quiz' : 'review';
    setMode(mode);

    tabReview.addEventListener('click', () => setMode('review'));
    tabQuiz.addEventListener('click', () => setMode('quiz'));
    downloadBtn.addEventListener('click', () => {
      if (window.downloadReviewerPDF) window.downloadReviewerPDF();
    });

    const restart = document.getElementById('restartBtn');
    if (restart) restart.addEventListener('click', () => {
      state.current = 0; state.score = 0; state.answered = false;
      resultCard.classList.remove('show');
      viewArea.style.display = 'block';
      renderQuiz();
    });
  }

  function setMode(mode) {
    state.mode = mode;
    tabReview.classList.toggle('active', mode === 'review');
    tabQuiz.classList.toggle('active', mode === 'quiz');
    resultCard.classList.remove('show');
    viewArea.style.display = 'block';

    if (mode === 'review') renderReviewer();
    else renderQuiz();
  }

  /* ---------- Reviewer Mode (questions + answers) ---------- */
  function renderReviewer() {
    const html = `
      <div class="reviewer-list">
        ${ALL.map((q, i) => `
          <div class="review-item">
            <div class="rq">
              <span class="num">${i + 1}.</span>
              <span>${q.q}</span>
            </div>
            ${q.o.map((opt, j) => `
              <div class="ro ${j === q.a ? 'correct' : ''}">
                <span class="ltr">${String.fromCharCode(65 + j)}</span>
                <span>${opt}</span>
              </div>
            `).join('')}
            <div class="answer-tag">
              <i class="fa-solid fa-circle-check"></i>
              Answer: ${String.fromCharCode(65 + q.a)}. ${q.o[q.a]}
            </div>
          </div>
        `).join('')}
      </div>
    `;
    viewArea.innerHTML = html;
  }

  /* ---------- Quiz Mode ---------- */
  function renderQuiz() {
    state.answered = false;
    const q = ALL[state.current];
    updateProgress();

    viewArea.innerHTML = `
      <div class="progress"><div class="progress-bar" id="progressBar"></div></div>
      <div class="question-card">
        <div class="q-num">Question ${state.current + 1} of ${ALL.length}</div>
        <div class="q-text">${q.q}</div>
        <div class="options">
          ${q.o.map((opt, i) => `
            <div class="option" data-index="${i}">
              <span class="letter">${String.fromCharCode(65 + i)}</span>
              <span>${opt}</span>
            </div>
          `).join('')}
        </div>
        <div class="feedback" id="feedback"></div>
        <div class="nav-buttons">
          <button class="btn secondary" id="prevBtn" ${state.current === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-arrow-left"></i> Previous
          </button>
          <button class="btn" id="nextBtn" style="display:none;">
            ${state.current === ALL.length - 1
              ? 'Finish <i class="fa-solid fa-flag-checkered"></i>'
              : 'Next <i class="fa-solid fa-arrow-right"></i>'}
          </button>
        </div>
      </div>
    `;

    viewArea.querySelectorAll('.option').forEach((el) => {
      el.addEventListener('click', () => selectOption(parseInt(el.dataset.index)));
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
      if (state.current > 0) { state.current--; renderQuiz(); }
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
      if (state.current < ALL.length - 1) {
        state.current++; renderQuiz();
      } else {
        showResult();
      }
    });

    updateProgress();
  }

  function selectOption(idx) {
    if (state.answered) return;
    state.answered = true;
    const q = ALL[state.current];
    const options = viewArea.querySelectorAll('.option');
    const feedback = document.getElementById('feedback');

    options.forEach((el, i) => {
      el.classList.add('disabled');
      if (i === q.a) el.classList.add('correct');
      if (i === idx && i !== q.a) el.classList.add('wrong');
    });

    if (idx === q.a) {
      state.score++;
      feedback.className = 'feedback show ok';
      feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> Correct! Great job.';
    } else {
      feedback.className = 'feedback show bad';
      feedback.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Incorrect. The correct answer is <strong>${String.fromCharCode(65 + q.a)}. ${q.o[q.a]}</strong>.`;
    }

    document.getElementById('nextBtn').style.display = 'inline-flex';
  }

  function updateProgress() {
    const bar = document.getElementById('progressBar');
    if (bar) bar.style.width = `${((state.current + 1) / ALL.length) * 100}%`;
  }

  function showResult() {
    viewArea.style.display = 'none';
    resultCard.classList.add('show');

    const total = ALL.length;
    const pct = Math.round((state.score / total) * 100);
    document.getElementById('scoreText').textContent = `${state.score} / ${total}`;
    document.getElementById('scorePercent').textContent = `${pct}%`;

    const emoji = document.getElementById('resultEmoji');
    const title = document.getElementById('resultTitle');
    if (pct >= 90) { emoji.textContent = '🏆'; title.textContent = 'Outstanding!'; }
    else if (pct >= 75) { emoji.textContent = '🎉'; title.textContent = 'Great Job!'; }
    else if (pct >= 60) { emoji.textContent = '👍'; title.textContent = 'Good Effort!'; }
    else { emoji.textContent = '📚'; title.textContent = 'Keep Reviewing!'; }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.initTheme) window.initTheme();
    if (window.initDrawer) window.initDrawer();
    setTimeout(init, 50);
  });
})();