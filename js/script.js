let currentSituation = 1;
const maxSituation = 3;

const reactionTexts = {
  1: {
    correct: "Rigtigt! Du undgik phishing ved at tjekke afsender og link.",
    wrong: "Det er ikke sikkert. Phishing-mails kan se ægte ud, så du skal altid undersøge afsender og link, før du reagerer."
  },
  2: {
    correct: "Godt valgt! Lange, komplekse passwords er meget sværere at knække.",
    wrong: "Forkert. Korte eller simple adgangskoder er meget lette at gætte og giver lav sikkerhed."
  },
  3: {
    correct: "Rigtigt! Følsomme oplysninger skal fjernes hurtigt for at undgå misbrug.",
    wrong: "Forkert. Personlige oplysninger som studiekort og CPR‑nummer kan misbruges, så opslaget skal håndteres med det samme."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.getElementById("hero");
  const gameContent = document.getElementById("gameContent");
  const startBtn = document.getElementById("startBtn");
  const restartBtn = document.getElementById("restartBtn");
  const views = document.querySelectorAll(".view");

  const overlay = document.getElementById("reactionOverlay");
  const reactionImage = document.getElementById("reactionImage");
  const reactionText = document.getElementById("reactionText");
  const reactionBtn = document.getElementById("reactionBtn");

  let pendingCorrect = false;
  let pendingSituation = 1;

  /*Start*/
  startBtn.addEventListener("click", () => {
    hero.classList.add("hidden");
    gameContent.classList.remove("hidden");
    currentSituation = 1;
    showSituation(currentSituation, views);
  });

  /*Restart*/
  restartBtn.addEventListener("click", () => {
    gameContent.classList.add("hidden");
    hero.classList.remove("hidden");
    currentSituation = 1;
    showSituation(currentSituation, views);
  });

  /*Svar-knapper*/
  document.querySelectorAll(".btn-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      const situationNumber = Number(btn.closest(".view").dataset.situation);
      const isCorrect = btn.dataset.correct === "true";

      pendingCorrect = isCorrect;
      pendingSituation = situationNumber;

      showReaction(isCorrect, situationNumber, overlay, reactionImage, reactionText, reactionBtn);
    });
  });

  /*Reaction-knap*/
  reactionBtn.addEventListener("click", () => {
    overlay.classList.add("hidden");

    if (pendingCorrect) {
      if (pendingSituation < maxSituation) {
        currentSituation = pendingSituation + 1;
        showSituation(currentSituation, views);
      } else {
        currentSituation = 4;
        showSituation(currentSituation, views);
      }
    }
  });
});

/*Vis situation*/
function showSituation(n, views) {
  views.forEach(view => {
    const num = Number(view.dataset.situation);
    view.classList.toggle("view--active", num === n);
  });
}

/*Vis reaktion*/
function showReaction(isCorrect, situationNumber, overlay, imgEl, textEl, btnEl) {
  const text = reactionTexts[situationNumber][isCorrect ? "correct" : "wrong"];
  textEl.textContent = text;
  imgEl.src = isCorrect ? "img/correct.png" : "img/wrong.png";

 // Hvis det er sidste situation → knappen skal hedde "Afslut"
if (isCorrect && situationNumber === 3) {
    btnEl.textContent = "Afslut";
} else {
    btnEl.textContent = isCorrect ? "Videre" : "Prøv igen";
}

  overlay.classList.remove("hidden");
}
