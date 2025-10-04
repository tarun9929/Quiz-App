const quiz = [
  {
    question: "Who is known as the father of computers?",
    a: "Charles Babbage",
    b: "Alan Turing",
    c: "John von Neumann",
    d: "Bill Gates",
    correct: "a",
    marks: 2,
  },
  {
    question: "What does HTTP stand for?",
    a: "HyperText Transfer Protocol",
    b: "Hyper Transfer Text Protocol",
    c: "HighText Transfer Process",
    d: "Hyper Tool Transfer Protocol",
    correct: "a",
    marks: 2,
  },
  {
    question: "Which company developed the Windows operating system?",
    a: "Apple",
    b: "Microsoft",
    c: "IBM",
    d: "Google",
    correct: "b",
    marks: 2,
  },
  {
    question: "In binary, what is the result of 1 + 1?",
    a: "10",
    b: "1",
    c: "2",
    d: "11",
    correct: "a",
    marks: 2,
  },
  {
    question:
      "Which programming language is primarily used for iOS app development?",
    a: "Kotlin",
    b: "Swift",
    c: "Java",
    d: "C#",
    correct: "b",
    marks: 2,
  },
  {
    question: "What does 'AI' stand for in technology?",
    a: "Automated Information",
    b: "Artificial Intelligence",
    c: "Advanced Internet",
    d: "Applied Interface",
    correct: "b",
    marks: 2,
  },
  {
    question: "Who is the founder of Linux?",
    a: "Richard Stallman",
    b: "Linus Torvalds",
    c: "Steve Jobs",
    d: "Mark Zuckerberg",
    correct: "b",
    marks: 2,
  },
  {
    question: "What is the brain of a computer called?",
    a: "Motherboard",
    b: "CPU",
    c: "RAM",
    d: "Hard Drive",
    correct: "b",
    marks: 2,
  },
  {
    question: "Which of these is NOT a programming language?",
    a: "Python",
    b: "Ruby",
    c: "Cobra",
    d: "HTML",
    correct: "d",
    marks: 2,
  },
  {
    question: "What does SQL stand for?",
    a: "Structured Query Language",
    b: "System Query Logic",
    c: "Simple Question Language",
    d: "Sequential Query Line",
    correct: "a",
    marks: 2,
  },
];

const question = document.getElementById("question");
const interval = 1000;
const maxInterval = 10;
let pointer = 0;
const marks = 2 * quiz.length;
const answers = [];
let ans = "";

const next = document.getElementById("next");
const scoreboard = document.getElementById("scoreboard");
const totalMarks = document.getElementById("total-marks");

totalMarks.innerText = marks;

function screen(pointer) {
  const options = document.querySelectorAll("label");
  const current = quiz[pointer];
  const quizOptions = [current.a, current.b, current.c, current.d];

  question.innerText = current.question;

  options.forEach((element, index) => {
    element.innerText = quizOptions[index];
  });
}

function startClock() {
  const clock = document.getElementById("clock");
  let counter = 10;

  clock.innerText = counter;
  const intervalPinter = setInterval(() => {
    if (counter) {
      counter = counter - 1;
      clock.innerText = counter;
    } else {
      clearInterval(intervalPinter);
      next.click();
    }
  }, interval);

  return intervalPinter;
}

function manageClock() {
  const intervalPinter = startClock();

  return function () {
    clearInterval(intervalPinter);
  };
}

function restartClock(stop) {
  stop();
  return manageClock();
}

function calculateMarks() {
  let result = 0;
  answers.forEach((element, index) => {
    if (quiz[index].correct === element) {
      result += quiz[index].marks;
    }
  });

  return result;
}

function showResult() {
  const result = document.getElementById("result");
  console.log(quiz.length, answers.length);
  quiz.forEach((element, index) => {
    result.innerHTML += `
    <div class="result-questions">
            <h1>${element.question}</h1>
            <div class="result-options">
              <div>
                <h3 class="currect">Currect Answer: <span>${
                  element.correct
                }</span></h3>
                <h3>${element[element.correct]}</h3>
              </div>
              <div>
                <h3 class=${
                  element.correct === answers[index] ? "currect" : "wrong"
                }>Your Answer: <span>${
      answers[index] || "No Answer"
    }</span></h3>
                <h3>${element[answers[index]] || "No Answer"}</h3>
              </div>
            </div>
          </div>
    `;
  });
}

screen(pointer);
let stop = manageClock();

const container = document.querySelector(".container");

container.addEventListener("click", (event) => {
  if (Array.from(event.target.classList).includes("input")) {
    ans = event.target.value;
  }
});

next.addEventListener("click", () => {
  if (pointer < quiz.length - 1) {
    const inputElements = document.querySelectorAll(".input");

    inputElements.forEach((element) => {
      element.checked = false;
    });
    answers.push(ans);
    ans = "";

    pointer = pointer + 1;
    screen(pointer);
    stop = restartClock(stop);
  } else {
    alert("Exam has completed");
    answers.push(ans);
    ans = "";
    const score = document.getElementById("your-score");
    score.innerText = calculateMarks();
    console.log(answers);
    stop();
    showResult();
    container.classList.add("hidden");
    scoreboard.classList.remove("hidden");
  }
});
