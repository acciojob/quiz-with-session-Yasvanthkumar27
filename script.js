// GLOBAL questions array (Cypress uses this)
var questions = [
  {
    question: "What is 2 + 2?",
    choices: ["4", "3", "5", "6"],
    correctIndex: 0 // first option correct
  },
  {
    question: "Which language runs in a web browser?",
    choices: ["JavaScript", "C", "Java", "Python"],
    correctIndex: 0 // first option correct
  },
  {
    question: "Which planet is known as the Red Planet?",
    choices: ["Jupiter", "Mars", "Earth", "Venus"],
    correctIndex: 1
  },
  {
    question: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Tool Multi Language"
    ],
    correctIndex: 0 // first option correct
  },
  {
    question: "CSS is mainly used for?",
    choices: [
      "Storing data",
      "Styling web pages",
      "Executing code",
      "Managing databases"
    ],
    correctIndex: 1
  }
];

// ---------- RENDER QUESTIONS UI ----------
var questionsContainer = document.getElementById("questions");

questions.forEach(function (q, qIndex) {
  // wrapper div for each question
  var div = document.createElement("div");

  // question text
  var p = document.createElement("p");
  p.textContent = q.question;
  div.appendChild(p);

  // 4 options
  q.choices.forEach(function (choice, cIndex) {
    var label = document.createElement("label");

    var input = document.createElement("input");
    input.type = "radio";
    input.name = "question" + qIndex; // one group per question
    input.value = choice; // Cypress checks this value

    // mark correct answer
    if (cIndex === q.correctIndex) {
      input.setAttribute("data-correct", "true");
    }

    label.appendChild(input);
    label.appendChild(document.createTextNode(choice));

    div.appendChild(label);
  });

  questionsContainer.appendChild(div);
});

// ---------- ELEMENT REFERENCES ----------
var submitBtn = document.getElementById("submit");
var scoreDiv = document.getElementById("score");

// ---------- PROGRESS (SESSION STORAGE) ----------

function loadProgress() {
  var stored = sessionStorage.getItem("progress");
  if (!stored) return;

  var progress;
  try {
    progress = JSON.parse(stored) || {};
  } catch (e) {
    return;
  }

  Object.keys(progress).forEach(function (name) {
    var value = progress[name];
    var selector =
      'input[type="radio"][name="' + name + '"][value="' + value + '"]';
    var input = document.querySelector(selector);
    if (input) {
      input.checked = true;
    }
  });
}

function initProgressListeners() {
  var radios = document.querySelectorAll('#questions input[type="radio"]');
  var progress = {};
  var stored = sessionStorage.getItem("progress");

  if (stored) {
    try {
      progress = JSON.parse(stored) || {};
    } catch (e) {
      progress = {};
    }
  }

  radios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      if (radio.checked) {
        progress[radio.name] = radio.value;
        sessionStorage.setItem("progress", JSON.stringify(progress));
      }
    });
  });
}

// ---------- SCORE (LOCAL STORAGE) ----------

// initially: score should be empty unless there is a stored score
var lastScore = localStorage.getItem("score");
if (lastScore !== null) {
  scoreDiv.textContent = "Your score is " + lastScore + " out of 5.";
} else {
  scoreDiv.textContent = ""; // Cypress expects empty on first load
}

function initSubmit() {
  submitBtn.addEventListener("click", function (event) {
    event.preventDefault();

    var score = 0;

    // count checked radios that are marked as correct
    var correctRadios = document.querySelectorAll(
      '#questions input[type="radio"][data-correct="true"]'
    );

    correctRadios.forEach(function (r) {
      if (r.checked) {
        score++;
      }
    });

    // display score
    scoreDiv.textContent = "Your score is " + score + " out of 5.";

    // store score in localStorage as string
    localStorage.setItem("score", String(score));
  });
}

// ---------- INIT ----------
loadProgress();
initProgressListeners();
initSubmit();
