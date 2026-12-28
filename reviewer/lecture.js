/* ================= Reviewer: lecture.js ================= */
(function () {
  'use strict';

  /* ---------- Question Bank ---------- */
  const QUESTIONS = [
    { q: "Genetics is a branch of biology that deals with:", o: ["Animal nutrition and feeding","Heredity and variation of organisms","Animal housing and management","Reproduction and artificial insemination"], a: 1 },
    { q: "The transmission of traits from one generation to the next is called:", o: ["Variation","Mutation","Heredity","Replication"], a: 2 },
    { q: "Variation deals with:", o: ["The genetic differences between organisms","The transmission of traits","The copying of DNA","The number of chromosomes"], a: 0 },
    { q: "Which of the following are the three main areas of animal genetics?", o: ["Mendelian, Population/Statistical, Quantitative/Biometrical","Mendelian, Reproductive, Nutritional","Population, Environmental, Behavioral","Quantitative, Molecular, Cellular"], a: 0 },
    { q: "Population genetics is also known as:", o: ["Biometrical genetics","Statistical genetics","Mendelian genetics","Molecular genetics"], a: 1 },
    { q: "Quantitative genetics is also known as:", o: ["Statistical genetics","Mendelian genetics","Biometrical genetics","Population genetics"], a: 2 },
    { q: "The smallest unit of inheritance is the:", o: ["Chromosome","Nucleus","Gene","DNA"], a: 2 },
    { q: "Genes are found as segments of:", o: ["RNA on a ribosome","DNA on a chromosome","Protein on a histone","Sugar on a nucleotide"], a: 1 },
    { q: "Which of the following is NOT a function of genes?", o: ["Store and transmit genetic information","Copy or replicate itself with consistency and precision","Undergo mutation or error in copying","Synthesize carbohydrates for energy"], a: 3 },
    { q: "Genes store and transmit genetic information from:", o: ["Cell to cell and parent to offspring","Organ to organ only","Tissue to tissue only","Blood to blood only"], a: 0 },
    { q: "The ability of genes to undergo mutation means that:", o: ["They always stay the same","Errors in copying can be subsequently copied and replicated","They cannot be inherited","They only affect somatic cells"], a: 1 },
    { q: "Which correctly describes the relationship between gene, DNA, and chromosome?", o: ["Chromosome → Gene → DNA","Gene → Chromosome → DNA","DNA → Gene → Chromosome","Gene is a segment of DNA found on a chromosome"], a: 3 },
    { q: "DNA is found in the:", o: ["Cytoplasm","Nucleus of the cell","Cell membrane","Ribosome"], a: 1 },
    { q: "DNA forms the backbone of the:", o: ["Gene","Nucleus","Chromosome","Histone"], a: 2 },
    { q: "The structure of DNA is described as:", o: ["Single-stranded linear","Spiral or double helix","Triple helix","Circular ring"], a: 1 },
    { q: "DNA is composed of nucleotides. Which are the components of a nucleotide?", o: ["Deoxyribose sugar, phosphate, and nitrogen base","Ribose sugar, phosphate, and amino acid","Glucose, phosphate, and nitrogen base","Deoxyribose sugar, sulfate, and nitrogen base"], a: 0 },
    { q: "Which of the following are the four nitrogenous bases in DNA?", o: ["Adenine, Uracil, Guanine, Cytosine","Adenine, Thymine, Guanine, Cytosine","Adenine, Thymine, Glycine, Cytosine","Alanine, Thymine, Guanine, Cytosine"], a: 1 },
    { q: "DNA is wound up into a thin fiber which is wrapped around proteins called:", o: ["Nucleosomes","Histones","Centromeres","Chromatids"], a: 1 },
    { q: "The histone and DNA structure forms a beadlike structure known as:", o: ["Chromosome","Nucleosome","Supercoil","Telomere"], a: 1 },
    { q: "In the DNA packaging hierarchy, DNA wraps around histones to form nucleosomes, which coil into:", o: ["Chromosomes directly","Coils and supercoils","Genes","Alleles"], a: 1 },
    { q: "The two arms of a chromosome are separated by the:", o: ["Telomere","Centromere","Chromatid","Nucleosome"], a: 1 },
    { q: "The ends of a chromosome are called:", o: ["Centromeres","Telomeres","Chromatids","Loci"], a: 1 },
    { q: "The short arm of a chromosome is designated as:", o: ["q arm","p arm","r arm","s arm"], a: 1 },
    { q: "The long arm of a chromosome is designated as:", o: ["p arm","q arm","r arm","s arm"], a: 1 },
    { q: "Chromosomes are described as:", o: ["Slender, thread-like strands containing genes","Round bodies containing RNA","Flat discs containing proteins","Spherical structures containing lipids"], a: 0 },
    { q: "Within a species, the number of chromosome pairs is:", o: ["Variable depending on breed","Constant regardless of breed","Different for every individual","Only constant in males"], a: 1 },
    { q: "How many chromosomes (2n) does a human have?", o: ["23","46","48","60"], a: 1 },
    { q: "How many pairs of chromosomes does cattle have?", o: ["19","27","30","32"], a: 2 },
    { q: "How many chromosomes (2n) does sheep have?", o: ["38","46","54","60"], a: 2 },
    { q: "How many pairs of chromosomes does swine have?", o: ["19","27","30","32"], a: 0 },
    { q: "How many chromosomes (2n) does a goat have?", o: ["38","54","60","64"], a: 2 },
    { q: "How many pairs of chromosomes does a horse have?", o: ["19","30","32","39"], a: 2 },
    { q: "How many chromosomes does a mule have?", o: ["60","63 (31+1n)","64","78"], a: 1 },
    { q: "How many chromosomes (2n) does a turkey have?", o: ["60","78","82","64"], a: 2 },
    { q: "How many pairs of chromosomes does a chicken have?", o: ["30","39","41","32"], a: 1 },
    { q: "Each body cell contains how many pairs of sex chromosomes?", o: ["One pair","Two pairs","22 pairs","23 pairs"], a: 0 },
    { q: "All chromosomes other than sex chromosomes are called:", o: ["Autosomes","Allosomes","Homosomes","Chromatids"], a: 0 },
    { q: "Autosomes carry genetic material but:", o: ["Determine the sex of the individual","Do not determine sex","Are found only in males","Are found only in females"], a: 1 },
    { q: "Sex chromosomes:", o: ["Do not carry genetic material","Determine the sex of the individual","Are the same in all species","Are found only in poultry"], a: 1 },
    { q: "In mammals, the female has which sex chromosome combination?", o: ["XY","XX","ZW","ZZ"], a: 1 },
    { q: "In mammals, the male has which sex chromosome combination?", o: ["XX","XY","ZW","ZZ"], a: 1 },
    { q: "In poultry, the female has which sex chromosome combination?", o: ["XX","XY","ZW","ZZ"], a: 2 },
    { q: "In poultry, the male has which sex chromosome combination?", o: ["XX","XY","ZW","ZZ"], a: 3 },
    { q: "A normal human karyotype shows how many autosome pairs?", o: ["1","22","23","46"], a: 1 },
    { q: "Genes occupying corresponding loci on homologous chromosomes that affect the same trait but in different ways are called:", o: ["Histones","Alleles","Nucleosomes","Autosomes"], a: 1 },
    { q: "Alleles usually exist in:", o: ["One form only","Two or more alternative forms","Three forms only","Four forms only"], a: 1 },
    { q: "The specific location of a gene on a chromosome is called the:", o: ["Allele","Locus","Centromere","Telomere"], a: 1 },
    { q: "Having identical genes (one from each parent) for a particular characteristic is:", o: ["Heterozygous","Homozygous","Dominant","Recessive"], a: 1 },
    { q: "Having two different genes for a particular characteristic is:", o: ["Heterozygous","Homozygous","Dominant","Recessive"], a: 0 },
    { q: "Genes on the same locus controlling a trait in the same way are called:", o: ["Heterozygous","Homozygous","Dominant","Recessive"], a: 1 },
    { q: "If genes contrast in controlling the trait, they are called:", o: ["Homozygous","Heterozygous","Dominant","Recessive"], a: 1 },
    { q: "The allele that masks or suppresses the expression of an alternate allele is:", o: ["Recessive","Dominant","Homozygous","Heterozygous"], a: 1 },
    { q: "A dominant trait appears in the:", o: ["Homozygous condition only","Heterozygous condition","Recessive condition only","Sex chromosome only"], a: 1 },
    { q: "An allele that is masked by a dominant allele and only appears in the homozygous condition is:", o: ["Dominant","Recessive","Heterozygous","Homozygous"], a: 1 },
    { q: "The combination of alleles in an individual is the:", o: ["Phenotype","Genotype","Locus","Allele"], a: 1 },
    { q: "The genetic makeup of an organism is the:", o: ["Phenotype","Genotype","Locus","Chromosome"], a: 1 },
    { q: "Any behavioral, biochemical, morphological, or physiological manifestation of the genotype is the:", o: ["Genotype","Phenotype","Locus","Allele"], a: 1 },
    { q: "The formula P = G + E + (G×E) represents:", o: ["Gene mutation rate","Phenotypic expression as influenced by genotype and environment","Chromosome number","Rate of genetic improvement"], a: 1 },
    { q: "In P = G + E + (G×E), what does 'G' represent?", o: ["Growth","Genotype","Gene","Gamete"], a: 1 },
    { q: "In P = G + E + (G×E), what does 'E' represent?", o: ["Evolution","Environment","Enzyme","Expression"], a: 1 },
    { q: "Which statement about genotype is TRUE?", o: ["It changes throughout the animal's life","It is fixed at conception and expressed until death","It is only influenced by environment","It cannot be inherited"], a: 1 },
    { q: "Genotype reflects:", o: ["The action of genes in different combinations within the individual","Only environmental factors","Only maternal factors","Only nutritional factors"], a: 0 },
    { q: "In the chicken example, WW = white, BB = black, BW = speckled. What is genotype BW?", o: ["Homozygous dominant","Homozygous recessive","Heterozygous","Purebred"], a: 2 },
    { q: "In the chicken example, which genotype is homozygous recessive?", o: ["WW","BB","BW","WB"], a: 1 },
    { q: "In the flower example, B = purple allele and b = white allele. Which genotype is homozygous dominant?", o: ["BB","Bb","bb","bB"], a: 0 },
    { q: "In the flower example, which genotype shows the recessive trait?", o: ["BB","Bb","bb","BB and Bb"], a: 2 },
    { q: "Which of the following is an example of a phenotypic trait?", o: ["Genotype BB","Eye color","Allele B","Locus on chromosome"], a: 1 },
    { q: "The interaction term (G×E) in the phenotypic formula means:", o: ["Genotype and environment act independently","The effect of genotype depends on the environment","Environment has no effect","Genotype has no effect"], a: 1 },
    { q: "Which species has the HIGHEST chromosome number (2n) among those listed?", o: ["Cattle","Horse","Turkey","Chicken"], a: 2 },
    { q: "Which species has the LOWEST chromosome number (2n) among those listed?", o: ["Swine","Sheep","Human","Goat"], a: 0 }
  ];

  /* ---------- Quiz State ---------- */
  const state = { current: 0, score: 0, answered: false };

  /* ---------- DOM ---------- */
  const area = document.getElementById('quizArea');
  const resultCard = document.getElementById('resultCard');

  function init() {
    if (!area) return; // not on quiz page
    state.current = 0;
    state.score = 0;
    state.answered = false;
    resultCard.classList.remove('show');
    area.style.display = 'block';
    renderQuestion();

    const restart = document.getElementById('restartBtn');
    if (restart) restart.addEventListener('click', resetQuiz);
  }

  function resetQuiz() {
    state.current = 0;
    state.score = 0;
    state.answered = false;
    resultCard.classList.remove('show');
    area.style.display = 'block';
    renderQuestion();
  }

  function renderQuestion() {
    const q = QUESTIONS[state.current];
    state.answered = false;
    updateProgress();

    area.innerHTML = `
      <div class="question-card">
        <div class="q-num">Question ${state.current + 1} of ${QUESTIONS.length}</div>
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
            ${state.current === QUESTIONS.length - 1
              ? 'Finish <i class="fa-solid fa-flag-checkered"></i>'
              : 'Next <i class="fa-solid fa-arrow-right"></i>'}
          </button>
        </div>
      </div>
    `;

    area.querySelectorAll('.option').forEach((el) => {
      el.addEventListener('click', () => selectOption(parseInt(el.dataset.index)));
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
      if (state.current > 0) { state.current--; renderQuestion(); }
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
      if (state.current < QUESTIONS.length - 1) {
        state.current++;
        renderQuestion();
      } else {
        showResult();
      }
    });
  }

  function selectOption(idx) {
    if (state.answered) return;
    state.answered = true;
    const q = QUESTIONS[state.current];
    const options = document.querySelectorAll('.option');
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
    if (bar) bar.style.width = `${((state.current + 1) / QUESTIONS.length) * 100}%`;
  }

  function showResult() {
    area.style.display = 'none';
    resultCard.classList.add('show');

    const total = QUESTIONS.length;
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

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    if (window.initTheme) window.initTheme();
    if (window.initDrawer) window.initDrawer();
    setTimeout(init, 50);
  });
})();