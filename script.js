const quizData = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hypertext Markup Language",
      "Hyperloop Machine Language",
      "Hyper Trainer Marking Language",
      "Home Tool Markup Language"
    ],
    answer: "Hypertext Markup Language"
  },
  {
    question: "What year was JavaScript created?",
    options: ["1996", "1995", "1994", "1997"],
    answer: "1995"
  },
  {
    question: "Which one is a JavaScript framework?",
    options: ["Django", "Flask", "React", "Laravel"],
    answer: "React"
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const currentQ = quizData[current];
  questionEl.textContent = currentQ.question;
  optionsEl.innerHTML = "";

  currentQ.options.forEach(option => {
    const li = document.createElement("li");
    li.textContent = option;
    li.onclick = () => selectOption(li, option);
    optionsEl.appendChild(li);
  });

  nextBtn.disabled = true;
}

function selectOption(element, selected) {
  const correct = quizData[current].answer;

  document.querySelectorAll("li").forEach(li => li.classList.remove("selected"));
  element.classList.add("selected");
  nextBtn.disabled = false;

  element.dataset.selected = selected;
}

nextBtn.onclick = () => {
  const selectedEl = document.querySelector("li.selected");
  const selected = selectedEl?.dataset.selected;

  if (selected === quizData[current].answer) {
    score++;
  }

  current++;

  if (current < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultEl.classList.remove("hidden");
  scoreEl.textContent = score;
}

// Initialize
loadQuestion();
