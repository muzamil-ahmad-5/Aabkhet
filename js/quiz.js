/* =========================================================
   AabKhet - Agriculture Quiz (quiz.js)
   10 MCQs covering Wheat, Cotton, Maize, Irrigation, Soil,
   Water Conservation, and Agriculture in Pakistan.
   ========================================================= */

const QUIZ_QUESTIONS = [
  {
    question: "1. In Pakistan, which cropping season is Wheat mainly grown in?",
    options: ["Kharif season", "Rabi season", "Monsoon-only season", "Summer-only season"],
    correctIndex: 1,
    explanation: "Wheat is Punjab's major Rabi (winter) crop, usually sown in November and harvested in April–May."
  },
  {
    question: "2. Which soil type drains water fastest and holds the least moisture?",
    options: ["Clay soil", "Loamy soil", "Sandy soil", "Peat soil"],
    correctIndex: 2,
    explanation: "Sandy soil has large particles and air spaces, so water drains quickly compared to clay or loamy soils."
  },
  {
    question: "3. According to standard Pakistani land units, 1 Acre equals how many Kanal?",
    options: ["4 Kanal", "8 Kanal", "12 Kanal", "20 Kanal"],
    correctIndex: 1,
    explanation: "By conventional Pakistani land measurement standards, 1 Acre = 8 Kanal and 1 Kanal = 20 Marla."
  },
  {
    question: "4. Which irrigation practice helps save water and reduce evaporation in Cotton fields?",
    options: [
      "Flooding the entire field at noon",
      "Bed-and-furrow irrigation during cooler hours",
      "Irrigating every day regardless of rain",
      "Leaving fields un-leveled"
    ],
    correctIndex: 1,
    explanation: "Bed-and-furrow irrigation paired with morning or evening watering reduces evaporation and prevents waterlogging."
  },
  {
    question: "5. At which growth stage is Maize especially sensitive to water shortage?",
    options: [
      "After harvest",
      "Tasseling and silking",
      "Dry grain storage",
      "Only after leaves dry"
    ],
    correctIndex: 1,
    explanation: "Water stress during tasseling and silking can reduce pollination and grain yield in maize."
  },
  {
    question: "6. If soil moisture is already high and 25 mm of rain fell yesterday, what is the smartest action?",
    options: [
      "Irrigate immediately with double water",
      "Delay irrigation and recheck soil moisture later",
      "Remove all topsoil",
      "Ignore field drainage"
    ],
    correctIndex: 1,
    explanation: "Adding irrigation water when the soil is already wet wastes water and can harm roots through waterlogging."
  },
  {
    question: "7. Which province produces the largest share of Pakistan's wheat and cotton?",
    options: ["Balochistan", "Punjab", "Gilgit-Baltistan", "Azad Kashmir"],
    correctIndex: 1,
    explanation: "Punjab's fertile Indus Basin plains and canal network make it Pakistan's largest producer of wheat and cotton."
  },
  {
    question: "8. Why is laser land leveling useful for farmers in Punjab?",
    options: [
      "It turns sandy soil into clay",
      "It spreads irrigation water evenly and reduces water waste",
      "It eliminates the need for seeds",
      "It stops rainfall completely"
    ],
    correctIndex: 1,
    explanation: "Level fields prevent water from pooling in low spots while leaving high spots dry, improving water efficiency."
  },
  {
    question: "9. Which soil type is generally considered best balanced for moisture retention and drainage?",
    options: ["Pure gravel", "Loamy soil", "Heavy waterlogged clay", "Pure dry sand"],
    correctIndex: 1,
    explanation: "Loamy soil combines sand, silt, and clay in balanced proportions, holding moisture well while draining excess water."
  },
  {
    question: "10. What is the first critical irrigation stage for Wheat after sowing (around 20–25 days)?",
    options: [
      "Crown root initiation",
      "Harvesting stage",
      "Threshing stage",
      "Seed storage stage"
    ],
    correctIndex: 0,
    explanation: "Crown root initiation (around 20–25 days after sowing) is vital for strong root and tiller development in wheat."
  }
];

let currentQuestionIndex = 0;
let score = 0;
let hasAnsweredCurrent = false;

document.addEventListener("DOMContentLoaded", function () {
  const nextBtn = document.getElementById("nextQuestionBtn");
  const restartBtn = document.getElementById("restartQuizBtn");

  if (nextBtn) {
    nextBtn.addEventListener("click", handleNextQuestion);
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", restartQuiz);
  }

  renderQuestion();
});

function renderQuestion() {
  hasAnsweredCurrent = false;
  const q = QUIZ_QUESTIONS[currentQuestionIndex];
  const total = QUIZ_QUESTIONS.length;

  // Update progress text, score badge, and progress bar
  document.getElementById("quizProgressText").textContent =
    "Question " + (currentQuestionIndex + 1) + " of " + total;
  document.getElementById("quizScoreBadge").textContent = "Score: " + score;

  const progressPercent = Math.round(((currentQuestionIndex + 1) / total) * 100);
  const bar = document.getElementById("quizProgressBar");
  bar.style.width = progressPercent + "%";
  bar.setAttribute("aria-valuenow", progressPercent);

  // Set question text
  document.getElementById("quizQuestion").textContent = q.question;

  // Hide previous feedback and disable Next button until an option is selected
  const feedbackBox = document.getElementById("quizFeedback");
  feedbackBox.className = "alert d-none mt-3 mb-3";
  feedbackBox.textContent = "";

  const nextBtn = document.getElementById("nextQuestionBtn");
  nextBtn.disabled = true;
  nextBtn.innerHTML =
    currentQuestionIndex === total - 1
      ? 'View Final Results <i class="fa-solid fa-flag-checkered ms-1"></i>'
      : 'Next Question <i class="fa-solid fa-arrow-right ms-1"></i>';

  // Render 4 option buttons
  const optionsContainer = document.getElementById("quizOptions");
  optionsContainer.innerHTML = "";

  const optionLetters = ["A", "B", "C", "D"];
  q.options.forEach(function (optionText, index) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.textContent = optionLetters[index] + ". " + optionText;
    btn.addEventListener("click", function () {
      selectOption(index);
    });
    optionsContainer.appendChild(btn);
  });
}

function selectOption(selectedIndex) {
  if (hasAnsweredCurrent) return;
  hasAnsweredCurrent = true;

  const q = QUIZ_QUESTIONS[currentQuestionIndex];
  const buttons = document.querySelectorAll(".quiz-option-btn");
  const feedbackBox = document.getElementById("quizFeedback");

  buttons.forEach(function (btn, idx) {
    btn.disabled = true;
    if (idx === q.correctIndex) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex) {
      btn.classList.add("incorrect");
    }
  });

  if (selectedIndex === q.correctIndex) {
    score++;
    document.getElementById("quizScoreBadge").textContent = "Score: " + score;
    feedbackBox.className = "alert alert-success mt-3 mb-3";
    feedbackBox.innerHTML =
      '<strong><i class="fa-solid fa-circle-check me-1"></i>Correct!</strong> ' +
      escapeHtml(q.explanation);
  } else {
    feedbackBox.className = "alert alert-danger mt-3 mb-3";
    feedbackBox.innerHTML =
      '<strong><i class="fa-solid fa-circle-xmark me-1"></i>Incorrect.</strong> ' +
      escapeHtml(q.explanation);
  }

  document.getElementById("nextQuestionBtn").disabled = false;
}

function handleNextQuestion() {
  if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    showFinalResults();
  }
}

function showFinalResults() {
  const total = QUIZ_QUESTIONS.length;
  const percent = Math.round((score / total) * 100);

  document.getElementById("quizCard").classList.add("d-none");
  document.getElementById("quizResultScreen").classList.remove("d-none");

  document.getElementById("finalScoreText").textContent = score + " / " + total;
  document.getElementById("finalPercentText").textContent = percent + "% Accuracy";

  let msg = "Good effort! Review the Crop Information page to strengthen your knowledge.";
  if (percent >= 80) {
    msg = "Excellent work! You have a strong grasp of Punjab crops and smart water management.";
  } else if (percent >= 50) {
    msg = "Nice job! You know the basics well—keep exploring AabKhet tools.";
  }
  document.getElementById("quizResultMessage").textContent = msg;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById("quizResultScreen").classList.add("d-none");
  document.getElementById("quizCard").classList.remove("d-none");
  renderQuestion();
}
