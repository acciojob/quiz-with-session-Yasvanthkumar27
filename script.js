
window.addEventListener("DOMContentLoaded", function () {
  var questionsContainer = document.getElementById("questions");
  var submitBtn = document.getElementById("submit");
  var scoreDiv = document.getElementById("score");

  // All radio options inside the questions container
  var options = questionsContainer.querySelectorAll('input[type="radio"]');

  // ---------- LOAD PROGRESS FROM SESSION STORAGE ----------
  var progress = {};
  var storedProgress = sessionStorage.getItem("progress");

  if (storedProgress) {
    try {
      progress = JSON.parse(storedProgress) || {};
    } catch (e) {
      progress = {};
    }
  }

  // Apply stored selections to radios
  options.forEach(function (opt) {
    var qName = opt.name;      // question identifier (group)
    var value = opt.value;     // option value

    if (progress[qName] === value) {
      opt.checked = true;
    }
  });

  // ---------- SHOW LAST SCORE FROM LOCAL STORAGE (IF ANY) ----------
  var lastScore = localStorage.getItem("score");
  if (lastScore !== null) {
    // If there is a stored score, display it
    scoreDiv.textContent = "Your score is " + lastScore + " out of 5.";
  } else {
    // Make sure it is empty initially (for Cypress test 1)
    scoreDiv.textContent = "";
  }

  // ---------- WHEN USER SELECTS AN OPTION, SAVE TO SESSION STORAGE ----------
  options.forEach(function (opt) {
    opt.addEventListener("change", function () {
      if (opt.checked) {
        var qName = opt.name;
        var value = opt.value;

        progress[qName] = value;
        sessionStorage.setItem("progress", JSON.stringify(progress));
      }
    });
  });

  // ---------- SUBMIT QUIZ ----------
  submitBtn.addEventListener("click", function (event) {
    // In case the button is inside a form
    event.preventDefault();

    var score = 0;

    // Count checked options that are marked correct
    options.forEach(function (opt) {
      if (opt.checked && opt.dataset.correct === "true") {
        score++;
      }
    });

    // Display score
    scoreDiv.textContent = "Your score is " + score + " out of 5.";

    // Store only the numeric score in localStorage
    localStorage.setItem("score", String(score));
  });
});