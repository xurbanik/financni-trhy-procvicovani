(() => {
  const menuScreen = document.getElementById("menu-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const resultScreen = document.getElementById("result-screen");

  const totalCountEl = document.getElementById("total-count");
  const startIndexInput = document.getElementById("start-index");
  const randomLimitSelect = document.getElementById("random-limit");
  const shuffleOptionsCheck = document.getElementById("shuffle-options");

  const btnSequential = document.getElementById("btn-sequential");
  const btnRandom = document.getElementById("btn-random");
  const btnBackMenu = document.getElementById("btn-back-menu");
  const btnCheck = document.getElementById("btn-check");
  const btnNext = document.getElementById("btn-next");
  const btnRetryWrong = document.getElementById("btn-retry-wrong");
  const btnRestart = document.getElementById("btn-restart");

  const modeBadge = document.getElementById("mode-badge");
  const scoreCorrectEl = document.getElementById("score-correct");
  const scoreWrongEl = document.getElementById("score-wrong");
  const progressText = document.getElementById("progress-text");
  const sourceMeta = document.getElementById("source-meta");
  const progressFill = document.getElementById("progress-fill");

  const typeBadge = document.getElementById("question-type-badge");
  const questionTextEl = document.getElementById("question-text");
  const optionsListEl = document.getElementById("options-list");
  const feedbackBox = document.getElementById("feedback-box");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackNote = document.getElementById("feedback-note");

  const finalPercentEl = document.getElementById("final-percent");
  const finalSummaryEl = document.getElementById("final-summary");

  totalCountEl.textContent = QUESTIONS.length;
  startIndexInput.max = QUESTIONS.length;

  let deck = [];
  let currentIndex = 0;
  let currentOptions = [];
  let selectedIndices = new Set();
  let answered = false;
  let correctCount = 0;
  let wrongCount = 0;
  let wrongQuestions = [];

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(screen) {
    menuScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    screen.classList.remove("hidden");
  }

  function startQuiz(questionsList, modeLabel) {
    deck = questionsList;
    currentIndex = 0;
    correctCount = 0;
    wrongCount = 0;
    wrongQuestions = [];

    modeBadge.textContent = modeLabel;
    scoreCorrectEl.textContent = "0";
    scoreWrongEl.textContent = "0";

    showScreen(quizScreen);
    renderQuestion();
  }

  function renderQuestion() {
    const q = deck[currentIndex];
    answered = false;
    selectedIndices = new Set();

    progressText.textContent = `Otázka ${currentIndex + 1} z ${deck.length}`;
    sourceMeta.textContent = `Otázka #${q.id} • Původní str. ${q.page}`;
    progressFill.style.width = `${(currentIndex / deck.length) * 100}%`;

    const isMulti = Boolean(q.multi);
    typeBadge.textContent = isMulti
      ? "Více správných odpovědí (vyber všechny)"
      : "Jedna správná odpověď";
    typeBadge.classList.toggle("multi", isMulti);

    questionTextEl.textContent = q.question;

    let opts = q.options.map((text, idx) => ({
      text,
      isCorrect: q.correct.includes(idx)
    }));

    if (shuffleOptionsCheck.checked) {
      opts = shuffleArray(opts);
    }
    currentOptions = opts;

    optionsListEl.innerHTML = "";
    currentOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (isMulti ? " is-multi" : "");
      btn.dataset.index = idx;

      const marker = document.createElement("span");
      marker.className = "option-marker";

      const label = document.createElement("span");
      label.textContent = opt.text;

      btn.appendChild(marker);
      btn.appendChild(label);
      btn.addEventListener("click", () => toggleOption(idx));
      optionsListEl.appendChild(btn);
    });

    feedbackBox.classList.add("hidden");
    feedbackBox.classList.remove("is-wrong");
    feedbackNote.textContent = "";

    btnCheck.disabled = true;
    btnCheck.classList.remove("hidden");
    btnNext.classList.add("hidden");
  }

  function toggleOption(idx) {
    if (answered) return;
    const q = deck[currentIndex];

    if (q.multi) {
      if (selectedIndices.has(idx)) {
        selectedIndices.delete(idx);
      } else {
        selectedIndices.add(idx);
      }
    } else {
      selectedIndices.clear();
      selectedIndices.add(idx);
    }

    const buttons = optionsListEl.querySelectorAll(".option-btn");
    buttons.forEach((btn, i) => {
      const isSelected = selectedIndices.has(i);
      btn.classList.toggle("selected", isSelected);
      btn.querySelector(".option-marker").textContent = isSelected ? "✓" : "";
    });

    btnCheck.disabled = selectedIndices.size === 0;
  }

  function checkAnswer() {
    if (answered || selectedIndices.size === 0) return;
    answered = true;

    const q = deck[currentIndex];
    let allRight = true;

    const buttons = optionsListEl.querySelectorAll(".option-btn");
    buttons.forEach((btn, i) => {
      const opt = currentOptions[i];
      const isSelected = selectedIndices.has(i);
      const marker = btn.querySelector(".option-marker");

      btn.disabled = true;
      btn.classList.remove("selected");

      if (opt.isCorrect && isSelected) {
        btn.classList.add("correct");
        marker.textContent = "✓";
      } else if (!opt.isCorrect && isSelected) {
        btn.classList.add("wrong");
        marker.textContent = "✗";
        allRight = false;
      } else if (opt.isCorrect && !isSelected) {
        btn.classList.add("missed");
        marker.textContent = "✓";
        allRight = false;
      } else {
        marker.textContent = "";
      }
    });

    if (allRight) {
      correctCount++;
      scoreCorrectEl.textContent = String(correctCount);
      feedbackBox.classList.remove("is-wrong");
      feedbackTitle.textContent = "Správně!";
    } else {
      wrongCount++;
      scoreWrongEl.textContent = String(wrongCount);
      wrongQuestions.push(q);
      feedbackBox.classList.add("is-wrong");
      feedbackTitle.textContent = "Špatně – správné možnosti jsou zvýrazněny výše.";
    }

    if (q.note) {
      feedbackNote.textContent = q.note;
      feedbackNote.classList.remove("hidden");
    } else {
      feedbackNote.classList.add("hidden");
    }

    feedbackBox.classList.remove("hidden");
    btnCheck.classList.add("hidden");
    btnNext.classList.remove("hidden");
    btnNext.textContent =
      currentIndex === deck.length - 1 ? "Zobrazit výsledky" : "Další otázka →";
  }

  function nextQuestion() {
    if (currentIndex < deck.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      showResults();
    }
  }

  function showResults() {
    progressFill.style.width = "100%";
    const total = deck.length;
    const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    finalPercentEl.textContent = `${percent} %`;
    finalSummaryEl.textContent = `Správně zodpovězeno ${correctCount} z ${total} otázek (chyb: ${wrongCount}).`;

    if (wrongQuestions.length > 0) {
      btnRetryWrong.classList.remove("hidden");
      btnRetryWrong.textContent = `Procvičit jen chybné otázky (${wrongQuestions.length})`;
    } else {
      btnRetryWrong.classList.add("hidden");
    }

    showScreen(resultScreen);
  }

  btnSequential.addEventListener("click", () => {
    let start = parseInt(startIndexInput.value, 10) || 1;
    start = Math.max(1, Math.min(QUESTIONS.length, start));
    const sliced = QUESTIONS.slice(start - 1);
    const label = start === 1 ? "Od první po poslední" : `Postupně od #${start}`;
    startQuiz(sliced, label);
  });

  btnRandom.addEventListener("click", () => {
    let shuffled = shuffleArray(QUESTIONS);
    const limit = randomLimitSelect.value;
    if (limit !== "all") {
      shuffled = shuffled.slice(0, parseInt(limit, 10));
    }
    startQuiz(shuffled, "Na přeskáčku");
  });

  btnBackMenu.addEventListener("click", () => showScreen(menuScreen));
  btnRestart.addEventListener("click", () => showScreen(menuScreen));
  btnCheck.addEventListener("click", checkAnswer);
  btnNext.addEventListener("click", nextQuestion);

  btnRetryWrong.addEventListener("click", () => {
    startQuiz([...wrongQuestions], "Oprava chyb");
  });

  document.addEventListener("keydown", (e) => {
    if (quizScreen.classList.contains("hidden")) return;
    if (e.key === "Enter") {
      e.preventDefault();
      if (!answered && !btnCheck.disabled) {
        checkAnswer();
      } else if (answered) {
        nextQuestion();
      }
    }
  });
})();