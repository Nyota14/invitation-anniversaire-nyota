"use strict";

/* ==================================================
   APPARITION DES ÉLÉMENTS AU DÉFILEMENT
================================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -30px 0px",
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* ==================================================
   ANNÉE AUTOMATIQUE
================================================== */

const currentYearElement =
  document.getElementById("currentYear");

if (currentYearElement) {
  currentYearElement.textContent =
    new Date().getFullYear();
}

/* ==================================================
   CONTRÔLE DE LA MUSIQUE YOUTUBE
================================================== */

const musicButton =
  document.getElementById("musicButton");

const musicText =
  document.getElementById("musicText");

const youtubePlayer =
  document.getElementById("youtubePlayer");

let isMusicPlaying = false;

/**
 * Envoie une commande au lecteur YouTube.
 *
 * @param {string} command
 */
function sendYouTubeCommand(command) {
  if (!youtubePlayer || !youtubePlayer.contentWindow) {
    return;
  }

  const message = {
    event: "command",
    func: command,
    args: [],
  };

  youtubePlayer.contentWindow.postMessage(
    JSON.stringify(message),
    "*"
  );
}

if (musicButton) {
  musicButton.addEventListener("click", () => {
    isMusicPlaying = !isMusicPlaying;

    sendYouTubeCommand(
      isMusicPlaying
        ? "playVideo"
        : "pauseVideo"
    );

    musicButton.classList.toggle(
      "playing",
      isMusicPlaying
    );

    if (musicText) {
      musicText.textContent =
        isMusicPlaying
          ? "Pause"
          : "Musique";
    }
  });
}

/* ==================================================
   ÉCLATS LUMINEUX
================================================== */

const sparklesContainer =
  document.getElementById("sparkles");

const sparkleSymbols = [
  "✦",
  "✧",
  "⋆",
  "·",
];

function createSparkle() {
  if (!sparklesContainer) {
    return;
  }

  const sparkle =
    document.createElement("span");

  sparkle.className =
    "dynamic-sparkle";

  sparkle.textContent =
    sparkleSymbols[
      Math.floor(
        Math.random() * sparkleSymbols.length
      )
    ];

  const positionX =
    Math.random() * 100;

  const positionY =
    Math.random() * 100;

  const size =
    8 + Math.random() * 22;

  const duration =
    1.5 + Math.random() * 2.5;

  sparkle.style.left =
    `${positionX}vw`;

  sparkle.style.top =
    `${positionY}vh`;

  sparkle.style.fontSize =
    `${size}px`;

  sparkle.style.animationDuration =
    `${duration}s`;

  sparklesContainer.appendChild(sparkle);

  window.setTimeout(() => {
    sparkle.remove();
  }, duration * 1000);
}

/* Création régulière des éclats */

window.setInterval(
  createSparkle,
  420
);

/* Quelques éclats dès l’ouverture */

for (let index = 0; index < 18; index += 1) {
  window.setTimeout(
    createSparkle,
    index * 100
  );
}

/* ==================================================
   CONFETTIS GLAMOUR
================================================== */

const confettiContainer =
  document.getElementById("confetti");

const confettiSymbols = [
  "♥",
  "◆",
  "●",
  "✦",
];

const confettiColors = [
  "#b96fd1",
  "#efbfdc",
  "#d4518c",
  "#ffffff",
  "#a5153f",
];

function createConfetti() {
  if (!confettiContainer) {
    return;
  }

  const confetti =
    document.createElement("span");

  confetti.className =
    "confetti-piece";

  confetti.textContent =
    confettiSymbols[
      Math.floor(
        Math.random() * confettiSymbols.length
      )
    ];

  confetti.style.left =
    `${Math.random() * 100}vw`;

  confetti.style.color =
    confettiColors[
      Math.floor(
        Math.random() * confettiColors.length
      )
    ];

  confetti.style.fontSize =
    `${7 + Math.random() * 13}px`;

  const duration =
    8 + Math.random() * 7;

  confetti.style.animationDuration =
    `${duration}s`;

  confetti.style.setProperty(
    "--drift",
    `${-110 + Math.random() * 220}px`
  );

  confettiContainer.appendChild(confetti);

  window.setTimeout(() => {
    confetti.remove();
  }, duration * 1000);
}

/* Les confettis restent plus discrets que les éclats */

window.setInterval(
  createConfetti,
  1150
);

for (let index = 0; index < 10; index += 1) {
  window.setTimeout(
    createConfetti,
    index * 240
  );
}

/* ==================================================
   PETIT EFFET DE PROFONDEUR SUR LE HERO
================================================== */

const hero =
  document.querySelector(".hero");

const heroImage =
  document.querySelector(".hero-image");

function updateHeroParallax() {
  if (!hero || !heroImage) {
    return;
  }

  const heroRectangle =
    hero.getBoundingClientRect();

  const heroHeight =
    heroRectangle.height;

  const progress =
    Math.min(
      Math.max(
        -heroRectangle.top / heroHeight,
        0
      ),
      1
    );

  heroImage.style.transform =
    `scale(1.04) translateY(${progress * 18}px)`;
}

window.addEventListener(
  "scroll",
  updateHeroParallax,
  {
    passive: true,
  }
);

updateHeroParallax();