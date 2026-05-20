// Osnovni podaci igre: velika i mala slova.
const letters = [
  { upper: "A", lower: "a" },
  { upper: "E", lower: "e" },
  { upper: "I", lower: "i" },
  { upper: "O", lower: "o" },
  { upper: "U", lower: "u" },
  { upper: "M", lower: "m" },
  { upper: "S", lower: "s" },
  { upper: "L", lower: "l" },
  { upper: "R", lower: "r" },
  { upper: "N", lower: "n" },
  { upper: "Š", lower: "š" },
  { upper: "Ž", lower: "ž" }
];

// Broj parova po razini.
const levels = {
  easy: 3,
  medium: 4,
  hard: 6
};

// Dodatni pokušaji za zvjezdice po razini.
const starLimits = {
  easy: { three: 3, two: 5 },
  medium: { three: 5, two: 8 },
  hard: { three: 8, two: 12 }
};

// Lokalni zvučni efekti za povratnu informaciju.
const sounds = {
  correct: new Audio("audio/correct.wav"),
  wrong: new Audio("audio/wrong.wav"),
  win: new Audio("audio/win.wav")
};

let audioContext = null;

// Dohvaćanje elemenata iz HTML-a.
const screens = {
  start: document.getElementById("start-screen"),
  level: document.getElementById("level-screen"),
  game: document.getElementById("game-screen"),
  end: document.getElementById("end-screen")
};

const startButton = document.getElementById("start-button");
const levelButtons = document.querySelectorAll(".level-button");
const backButtons = document.querySelectorAll(".back-button");
const playAgainButton = document.getElementById("play-again-button");
const changeLevelButton = document.getElementById("change-level-button");
const gameBoard = document.getElementById("game-board");
const matchedCountElement = document.getElementById("matched-count");
const totalPairsElement = document.getElementById("total-pairs");
const attemptCountElement = document.getElementById("attempt-count");
const messageElement = document.getElementById("message");
const finalMessage = document.getElementById("final-message");
const starsElement = document.getElementById("stars");

let currentLevel = "easy";
let totalPairs = 0;
let matchedPairs = 0;
let attempts = 0;
let selectedCards = [];
let boardLocked = false;

// Prikazuje samo jedan ekran aplikacije.
function showScreen(screenName) {
  Object.values(screens).forEach((screen) => {
    screen.classList.remove("active");
  });

  screens[screenName].classList.add("active");
}

// Miješa polje kartica kako bi svaka igra bila drugačija.
function shuffleCards(cards) {
  const shuffled = [...cards];

  for (let index = shuffled.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const temporaryCard = shuffled[index];
    shuffled[index] = shuffled[randomIndex];
    shuffled[randomIndex] = temporaryCard;
  }

  return shuffled;
}

// Postavlja tekst povratne poruke i njezin vizualni stil.
function setMessage(text, type = "") {
  messageElement.textContent = text;
  messageElement.className = `message ${type}`.trim();
}

// Stvara kratki rezervni ton ako lokalna audio datoteka ne postoji.
function playFallbackTone(name) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    return;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  audioContext.resume().catch(() => {
    // Ako preglednik blokira zvuk, igra nastavlja raditi bez prekida.
  });

  const toneSettings = {
    correct: { frequency: 660, duration: 0.14 },
    wrong: { frequency: 220, duration: 0.18 },
    win: { frequency: 880, duration: 0.28 }
  };
  const setting = toneSettings[name] || toneSettings.correct;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(setting.frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + setting.duration);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + setting.duration + 0.03);
}

// Pokušava reproducirati audio, a ako ga nema, koristi kratki rezervni ton.
function playSound(name) {
  const sound = sounds[name];

  if (!sound) {
    playFallbackTone(name);
    return;
  }

  function startFallback() {
    playFallbackTone(name);
  }

  sound.onerror = startFallback;

  try {
    sound.currentTime = 0;
    sound.play().catch(startFallback);
  } catch (error) {
    startFallback();
  }
}

// Vraća broj zvjezdica prema broju pokušaja.
function getStars() {
  const limits = starLimits[currentLevel];

  if (attempts <= totalPairs + limits.three) {
    return "★★★";
  }

  if (attempts <= totalPairs + limits.two) {
    return "★★☆";
  }

  return "★☆☆";
}

// Stvara HTML gumb koji predstavlja jednu memory karticu.
function createCard(cardData) {
  const card = document.createElement("button");
  const isUpperCard = cardData.type === "upper";

  card.type = "button";
  card.className = `card is-hidden ${isUpperCard ? "is-upper" : "is-lower"}`;
  card.dataset.pair = cardData.pair;
  card.dataset.type = cardData.type;
  card.setAttribute(
    "aria-label",
    isUpperCard ? `Veliko slovo ${cardData.value}` : `Malo slovo ${cardData.value}`
  );

  const content = document.createElement("span");
  content.className = "card-content";
  content.textContent = cardData.value;

  card.appendChild(content);
  card.addEventListener("click", () => handleCardClick(card));

  return card;
}

// Priprema kartice za odabranu razinu.
function buildDeck(pairCount) {
  const selectedLetters = shuffleCards(letters).slice(0, pairCount);
  const cards = [];

  selectedLetters.forEach((item) => {
    cards.push({ pair: item.upper, value: item.upper, type: "upper" });
    cards.push({ pair: item.upper, value: item.lower, type: "lower" });
  });

  return shuffleCards(cards);
}

// Pokreće novu igru za zadanu razinu.
function startGame(level) {
  currentLevel = level;
  totalPairs = levels[level];
  matchedPairs = 0;
  attempts = 0;
  selectedCards = [];
  boardLocked = false;

  matchedCountElement.textContent = matchedPairs;
  totalPairsElement.textContent = totalPairs;
  attemptCountElement.textContent = attempts;
  setMessage("Klikni dvije kartice i pronađi par.");
  gameBoard.innerHTML = "";

  buildDeck(totalPairs).forEach((cardData) => {
    gameBoard.appendChild(createCard(cardData));
  });

  showScreen("game");
}

// Otvara karticu i provjerava treba li usporediti par.
function handleCardClick(card) {
  if (boardLocked || card.classList.contains("is-open") || card.classList.contains("is-matched")) {
    return;
  }

  card.classList.remove("is-hidden");
  card.classList.add("is-open");
  selectedCards.push(card);

  if (selectedCards.length === 2) {
    checkSelectedCards();
  }
}

// Provjerava jesu li dvije otvorene kartice točan par.
function checkSelectedCards() {
  const [firstCard, secondCard] = selectedCards;
  const sameLetter = firstCard.dataset.pair === secondCard.dataset.pair;
  const differentTypes = firstCard.dataset.type !== secondCard.dataset.type;

  attempts++;
  attemptCountElement.textContent = attempts;

  if (sameLetter && differentTypes) {
    markCardsAsMatched(firstCard, secondCard);
    return;
  }

  closeCardsAfterDelay(firstCard, secondCard);
}

// Označava točan par i provjerava je li igra završila.
function markCardsAsMatched(firstCard, secondCard) {
  firstCard.classList.add("is-matched");
  secondCard.classList.add("is-matched");
  firstCard.disabled = true;
  secondCard.disabled = true;

  matchedPairs++;
  matchedCountElement.textContent = matchedPairs;
  selectedCards = [];
  setMessage("Točno!", "correct");
  playSound("correct");

  if (matchedPairs === totalPairs) {
    setTimeout(endGame, 700);
  }
}

// Zatvara netočan par nakon kratke pauze.
function closeCardsAfterDelay(firstCard, secondCard) {
  boardLocked = true;
  setMessage("Pokušaj ponovno", "wrong");
  playSound("wrong");

  setTimeout(() => {
    firstCard.classList.add("is-hidden");
    secondCard.classList.add("is-hidden");
    firstCard.classList.remove("is-open");
    secondCard.classList.remove("is-open");

    selectedCards = [];
    boardLocked = false;
    setMessage("Klikni dvije kartice i pronađi par.");
  }, 900);
}

// Prikazuje završni ekran s rezultatom.
function endGame() {
  finalMessage.textContent = `Bravo! Pronašao si sve parove u ${attempts} pokušaja.`;
  starsElement.textContent = getStars();
  playSound("win");
  showScreen("end");
}

// Povezivanje gumba s akcijama.
startButton.addEventListener("click", () => showScreen("level"));

levelButtons.forEach((button) => {
  button.addEventListener("click", () => {
    startGame(button.dataset.level);
  });
});

backButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.target);
  });
});

playAgainButton.addEventListener("click", () => {
  startGame(currentLevel);
});

changeLevelButton.addEventListener("click", () => {
  showScreen("level");
});
