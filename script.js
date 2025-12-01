// Your JS code here.

// Do not change code below this line
// This code will just display the questions to the screen
const questions = [
  {
    question: "What is the capital of France?",
    choices: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "What is the highest mountain in the world?",
    choices: ["Everest", "Kilimanjaro", "Denali", "Matterhorn"],
    answer: "Everest",
  },
  {
    question: "What is the largest country by area?",
    choices: ["Russia", "China", "Canada", "United States"],
    answer: "Russia",
  },
  {
    question: "Which is the largest planet in our solar system?",
    choices: ["Earth", "Jupiter", "Mars", "Saturn"],
    answer: "Jupiter",
  },
  {
    question: "What is the capital of Canada?",
    choices: ["Toronto", "Montreal", "Vancouver", "Ottawa"],
    answer: "Ottawa",
  },
];

// -------------- OUR LOGIC STARTS HERE --------------

// Load saved progress (if any)
let userAnswers = JSON.parse(sessionStorage.getItem("progress")) || {};

// Render all questions and options
function renderQuestions() {
  const questionsElement = document.getElementById("questions");
  questionsElement.innerHTML = "";

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];

    const questionElement = document.createElement("div");

    const questionText = document.createTextNode(question.question);
    questionElement.appendChild(questionText);

    for (let j = 0; j < question.choices.length; j++) {
      const choice = question.choices[j];

      const choiceElement = document.createElement("input");
      choiceElement.setAttribute("type", "radio");
      choiceElement.setAttribute("name", question-${i});
      choiceElement.setAttribute("value", choice);

      // Keep checked if it was saved before
      if (userAnswers[i] === choice) {
        choiceElement.checked = true;
      }

      // Save answer to sessionStorage whenever user changes it
      choiceElement.addEventListener("change", function () {
        userAnswers[i] = choice;
        sessionStorage.setItem("progress", JSON.stringify(userAnswers));
      });

      const choiceText = document.createTextNode(choice);

      questionElement.appendChild(choiceElement);
      questionElement.appendChild(choiceText);
    }

    questionsElement.appendChild(questionElement);
  }
}

// Handle submit: calculate score + store in localStorage
document.getElementById("submit").addEventListener("click", function () {
  let score = 0;

  for (let i = 0; i < questions.length; i++) {
    if (userAnswers[i] === questions[i].answer) {
      score++;
    }
  }

  const scoreText = Your score is ${score} out of ${questions.length}.;
  document.getElementById("score").innerText = scoreText;

  // Save score in localStorage with key "score"
  localStorage.setItem("score", score);
});

// On load, if score exists in localStorage, show it
const storedScore = localStorage.getItem("score");
if (storedScore !== null) {
  document.getElementById("score").innerText =
    Your score is ${storedScore} out of ${questions.length}.;
}

// Initial render
renderQuestions();
