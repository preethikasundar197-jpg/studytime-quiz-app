const questions = [
  {
    question: "Which language runs in the browser?",
    answers: ["Python", "C++", "JavaScript", "Java"],
    correct: 2
  },
  {
    question: "What does CSS stand for?",
    answers: ["Colorful Style Sheets", "Cascading Style Sheets", "Creative Style System", "Computer Style Sheet"],
    correct: 1
  },
  {
    question: "What year was JavaScript created?",
    answers: ["1991", "1995", "2000", "2005"],
    correct: 1
  },
  {
    question: "Which tag is used for a link in HTML?",
    answers: ["<p>", "<div>", "<a>", "<img>"],
    correct: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["//", "<!-- -->", "#", "**"],
    correct: 0
  },
  {
    question: "Which company created JavaScript?",
    answers: ["Google", "Microsoft", "Netscape", "Apple"],
    correct: 2
  },
  {
    question: "Which method shows a message box in JavaScript?",
    answers: ["alert()", "prompt()", "console.log()", "show()"],
    correct: 0
  },
  {
    question: "Which HTML tag displays the largest heading?",
    answers: ["<h6>", "<h1>", "<head>", "<header>"],
    correct: 1
  },
  {
    question: "Which CSS property changes text color?",
    answers: ["font-style", "color", "background", "text-align"],
    correct: 1
  },
  {
    question: "JavaScript variables are declared using:",
    answers: ["var / let / const", "int", "string", "define"],
    correct: 0
  }
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const quizBox = document.getElementById("quiz-box");

let current = 0;
let score = 0;

function loadQuestion() {
  const q = questions[current];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((ans, idx) => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.onclick = () => selectAnswer(idx);
    answersEl.appendChild(btn);
  });

  nextBtn.style.display = "none";
}

function selectAnswer(index) {
  const buttons = answersEl.children;
  [...buttons].forEach((btn, i) => {
    btn.disabled = true;
    if (i === questions[current].correct) btn.classList.add("correct");
    else if (i === index) btn.classList.add("wrong");
  });

  if (index === questions[current].correct) score++;
  nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
  current++;
  if (current < questions.length) loadQuestion();
  else showResult();
};

function showResult() {
  quizBox.classList.add("hide");
  resultBox.classList.remove("hide");
  scoreText.textContent = `${score} / ${questions.length}`;
}

restartBtn.onclick = () => {
  current = 0;
  score = 0;
  quizBox.classList.remove("hide");
  resultBox.classList.add("hide");
  loadQuestion();
};

loadQuestion();
