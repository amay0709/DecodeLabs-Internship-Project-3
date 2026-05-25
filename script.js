/* Quiz Categories Data */

const quizCategories = {

  Programming: [
    {
      question: "Which language is used for web development?",
      options: ["Python", "JavaScript", "C++", "Swift"],
      answer: "JavaScript"
    },
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks Text Mark Language",
        "Hyper Tool Multi Language"
      ],
      answer: "Hyper Text Markup Language"
    },
    {
      question: "Which company developed JavaScript?",
      options: ["Google", "Netscape", "Apple", "Meta"],
      answer: "Netscape"
    },
    {
      question: "Which symbol is used for comments in JS?",
      options: ["//", "#", "<!-- -->", "**"],
      answer: "//"
    },
    {
      question: "Which CSS property changes text color?",
      options: ["background", "font-style", "color", "font-color"],
      answer: "color"
    }
  ],

  Science: [
    {
      question: "Which planet is called the Red Planet?",
      options: ["Earth", "Mars", "Venus", "Saturn"],
      answer: "Mars"
    },
    {
      question: "Who discovered gravity?",
      options: ["Newton", "Einstein", "Tesla", "Galileo"],
      answer: "Newton"
    },
    {
      question: "What gas do humans breathe?",
      options: ["Nitrogen", "Carbon", "Oxygen", "Hydrogen"],
      answer: "Oxygen"
    },
    {
      question: "What is H2O?",
      options: ["Water", "Salt", "Oxygen", "Helium"],
      answer: "Water"
    },
    {
      question: "Which organ pumps blood?",
      options: ["Liver", "Heart", "Brain", "Kidney"],
      answer: "Heart"
    }
  ],

  Movies: [
    {
      question: "Who directed Titanic?",
      options: ["Nolan", "James Cameron", "Spielberg", "Russo"],
      answer: "James Cameron"
    },
    {
      question: "Which superhero is called Dark Knight?",
      options: ["Batman", "Iron Man", "Thor", "Superman"],
      answer: "Batman"
    },
    {
      question: "Which movie has Elsa?",
      options: ["Frozen", "Moana", "Encanto", "Tangled"],
      answer: "Frozen"
    },
    {
      question: "Which movie features Iron Man?",
      options: ["Avengers", "Avatar", "Titanic", "Joker"],
      answer: "Avengers"
    },
    {
      question: "Which movie won Oscar in 2020?",
      options: ["Parasite", "Joker", "1917", "Ford v Ferrari"],
      answer: "Parasite"
    }
  ],

  Sports: [
    {
      question: "Which country won FIFA 2022?",
      options: ["France", "Brazil", "Argentina", "Germany"],
      answer: "Argentina"
    },
    {
      question: "How many players in cricket team?",
      options: ["9", "10", "11", "12"],
      answer: "11"
    },
    {
      question: "Which sport uses racket?",
      options: ["Football", "Tennis", "Basketball", "Cricket"],
      answer: "Tennis"
    },
    {
      question: "Who is King of Football?",
      options: ["Messi", "Pele", "Ronaldo", "Neymar"],
      answer: "Pele"
    },
    {
      question: "Where is Wimbledon played?",
      options: ["USA", "England", "France", "Australia"],
      answer: "England"
    }
  ],

  Technology: [
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Processing Unit",
        "Central Program Utility",
        "Control Processing Unit"
      ],
      answer: "Central Processing Unit"
    },
    {
      question: "Who owns Android?",
      options: ["Apple", "Google", "Meta", "Microsoft"],
      answer: "Google"
    },
    {
      question: "What does AI mean?",
      options: [
        "Artificial Intelligence",
        "Automatic Internet",
        "Artificial Interface",
        "Advanced Integration"
      ],
      answer: "Artificial Intelligence"
    },
    {
      question: "Which company made iPhone?",
      options: ["Samsung", "Apple", "Google", "Sony"],
      answer: "Apple"
    },
    {
      question: "Which memory stores data permanently?",
      options: ["RAM", "ROM", "CPU", "GPU"],
      answer: "ROM"
    }
  ]

};

/* DOM Elements */

const categoryCards =
  document.querySelectorAll(".category-card");

const quizSection =
  document.getElementById("quizSection");

const resultSection =
  document.getElementById("resultSection");

const questionEl =
  document.getElementById("question");

const optionsEl =
  document.getElementById("options");

const scoreEl =
  document.getElementById("score");

const timerEl =
  document.getElementById("timer");

const nextBtn =
  document.getElementById("nextBtn");

const prevBtn =
  document.getElementById("prevBtn");

const progressBar =
  document.getElementById("progressBar");

const finalScore =
  document.getElementById("finalScore");

const searchInput =
  document.getElementById("searchInput");

const scrollBtn =
  document.getElementById("scrollBtn");

/* Variables */

let selectedCategory = "";
let quizData = [];

let currentQuestion = 0;
let score = 0;

let timer;
let timeLeft = 15;

/* Scroll Button */

scrollBtn.addEventListener("click", () => {

  document.getElementById("categories")
    .scrollIntoView({
      behavior:"smooth"
    });

});

/* Start Quiz */

categoryCards.forEach(card => {

  card.addEventListener("click", () => {

    selectedCategory =
      card.querySelector("h3").innerText;

    quizData =
      quizCategories[selectedCategory];

    currentQuestion = 0;
    score = 0;

    scoreEl.innerText = score;

    quizSection.classList.remove("hidden");

    window.scrollTo({
      top: quizSection.offsetTop,
      behavior:"smooth"
    });

    loadQuestion();

  });

});

/* Load Question */

function loadQuestion(){

  clearInterval(timer);

  timeLeft = 15;

  startTimer();

  const currentQuiz =
    quizData[currentQuestion];

  document.getElementById(
    "questionNumber"
  ).innerText =
    `Question ${currentQuestion + 1}`;

  questionEl.innerText =
    currentQuiz.question;

  optionsEl.innerHTML = "";

  currentQuiz.options.forEach(option => {

    const div =
      document.createElement("div");

    div.classList.add("option");

    div.innerText = option;

    div.addEventListener("click", () =>
      selectAnswer(div, option)
    );

    optionsEl.appendChild(div);

  });

  progressBar.style.width =
    `${(currentQuestion / quizData.length) * 100}%`;

}

/* Select Answer */

function selectAnswer(element, option){

  const correct =
    quizData[currentQuestion].answer;

  const allOptions =
    document.querySelectorAll(".option");

  allOptions.forEach(btn => {

    btn.style.pointerEvents = "none";

    if(btn.innerText === correct){

      btn.classList.add("correct");

    }

  });

  if(option === correct){

    score++;

    scoreEl.innerText = score;

  }else{

    element.classList.add("wrong");

  }

}

/* Next Button */

nextBtn.addEventListener("click", () => {

  currentQuestion++;

  if(currentQuestion < quizData.length){

    loadQuestion();

  }else{

    showResults();

  }

});

/* Previous Button*/

prevBtn.addEventListener("click", () => {

  if(currentQuestion > 0){

    currentQuestion--;

    loadQuestion();

  }

});

/*Timer */

function startTimer(){

  timerEl.innerText = `${timeLeft}s`;

  timer = setInterval(() => {

    timeLeft--;

    timerEl.innerText = `${timeLeft}s`;

    if(timeLeft <= 0){

      clearInterval(timer);

      currentQuestion++;

      if(currentQuestion < quizData.length){

        loadQuestion();

      }else{

        showResults();

      }

    }

  },1000);

}

/* Show Results */

function showResults(){

  quizSection.classList.add("hidden");

  resultSection.classList.remove("hidden");

  finalScore.innerText =
    `${score}/${quizData.length}`;

  localStorage.setItem(
    "quizScore",
    score
  );

  createChart();

}

/* Chart */

function createChart(){

  const ctx =
    document.getElementById("resultChart");

  new Chart(ctx, {

    type:"doughnut",

    data:{
      labels:["Correct","Wrong"],

      datasets:[{
        data:[
          score,
          quizData.length - score
        ]
      }]
    }

  });

}

/*  Theme Toggle */

const themeToggle =
  document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light");

});

/* Search Categories */

searchInput.addEventListener("keyup", () => {

  const value =
    searchInput.value.toLowerCase();

  const cards =
    document.querySelectorAll(".category-card");

  cards.forEach(card => {

    const text =
      card.innerText.toLowerCase();

    card.style.display =
      text.includes(value)
      ? "block"
      : "none";

  });

});