document.addEventListener("DOMContentLoaded", () => {
  const result = document.getElementById("result");
  let cyberpunkScore = 0;
  let cottagecoreScore = 0;
  let questionCount = 0;

  const answers = {
    q1a1: "cyberpunk",
    q1a2: "cottagecore",
    q2a1: "cyberpunk",
    q2a2: "cottagecore",
    q3a1: "cyberpunk",
    q3a2: "cottagecore"
  };

  Object.keys(answers).forEach(id => {
    const button = document.getElementById(id);
    button.addEventListener("click", () => {
      // Ignore if already answered
      const section = button.closest(".question-container");
      if (section.getAttribute("data-answered") === "true") return;

      // Score update
      const choice = answers[id];
      if (choice === "cyberpunk") cyberpunkScore++;
      else cottagecoreScore++;

      questionCount++;
      section.setAttribute("data-answered", "true");

      // Disable all buttons in the section
      const buttons = section.querySelectorAll("button");
      buttons.forEach(btn => btn.disabled = true);

      // Show result when all 3 questions are answered
      if (questionCount === 3) {
        showResult();
      }
    });
  });

  function showResult() {
    if (cyberpunkScore > cottagecoreScore) {
      result.innerText = "You are CYBERPUNK CORE.";
    } else if (cottagecoreScore > cyberpunkScore) {
      result.innerText = "You are COTTAGECORE"
    } else {
      result.innerText = "You're a blend of BOTH .";
    }
  }
});
