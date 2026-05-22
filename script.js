// Skup hrvatskih slova koji se koristi u sve tri igre.
const letters = [
  { upper: "A", lower: "a" },
  { upper: "B", lower: "b" },
  { upper: "C", lower: "c" },
  { upper: "Č", lower: "č" },
  { upper: "D", lower: "d" },
  { upper: "E", lower: "e" },
  { upper: "I", lower: "i" },
  { upper: "K", lower: "k" },
  { upper: "L", lower: "l" },
  { upper: "M", lower: "m" },
  { upper: "N", lower: "n" },
  { upper: "O", lower: "o" },
  { upper: "P", lower: "p" },
  { upper: "R", lower: "r" },
  { upper: "S", lower: "s" },
  { upper: "T", lower: "t" },
  { upper: "U", lower: "u" },
  { upper: "V", lower: "v" },
  { upper: "Z", lower: "z" },
  { upper: "Ž", lower: "ž" }
];

// Postavke za igre i razine.
const gameSettings = {
  memory: {
    title: "Memory slova",
    instruction: "Spoji veliko i malo slovo.",
    levels: {
      easy: { pairs: 3 },
      medium: { pairs: 4 },
      hard: { pairs: 6 }
    }
  },
  clickLetter: {
    title: "Klikni slovo",
    instruction: "Klikni traženo slovo.",
    levels: {
      easy: { options: 3, questions: 5 },
      medium: { options: 4, questions: 6 },
      hard: { options: 5, questions: 8 }
    }
  },
  lowercase: {
    title: "Pronađi malo slovo",
    instruction: "Pronađi malo slovo za prikazano veliko slovo.",
    levels: {
      easy: { options: 3, questions: 5 },
      medium: { options: 4, questions: 6 },
      hard: { options: 5, questions: 8 }
    }
  }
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
  game: document.getElementById("game-screen"),
  end: document.getElementById("end-screen")
};

const gameOptionButtons = document.querySelectorAll(".game-option");
const levelButtons = document.querySelectorAll(".level-button");
const backButtons = document.querySelectorAll(".back-button");
const startButton = document.getElementById("start-button");
const selectionMessage = document.getElementById("selection-message");
const playAgainButton = document.getElementById("play-again-button");
const changeGameButton = document.getElementById("change-game-button");

const gameTitle = document.getElementById("game-title");
const gameInstruction = document.getElementById("game-instruction");
const gameBoard = document.getElementById("game-board");
const messageElement = document.getElementById("message");
const targetText = document.getElementById("target-text");

const pairsInfo = document.getElementById("pairs-info");
const taskInfo = document.getElementById("task-info");
const correctInfo = document.getElementById("correct-info");
const matchedCountElement = document.getElementById("matched-count");
const totalPairsElement = document.getElementById("total-pairs");
const taskCountElement = document.getElementById("task-count");
const totalTasksElement = document.getElementById("total-tasks");
const correctCountElement = document.getElementById("correct-count");
const questionTotalElement = document.getElementById("question-total");
const attemptCountElement = document.getElementById("attempt-count");

const finalMessage = document.getElementById("final-message");
const starsElement = document.getElementById("stars");

let selectedGame = "";
let selectedLevel = "";
let currentGame = "";
let currentLevel = "";
let attempts = 0;
let matchedPairs = 0;
let totalPairs = 0;
let selectedCards = [];
let boardLocked = false;
let correctAnswers = 0;
let totalQuestions = 0;
let currentQuestionIndex = 0;
let questionLetters = [];
let currentQuestion = null;

// Prikazuje samo jedan ekran aplikacije.
function showScreen(screenName) {
  Object.values(screens).forEach((screen) => {
    screen.classList.remove("active");
  });

  screens[screenName].classList.add("active");
}

// Miješa polje kako bi svaki pokušaj igre bio malo drugačiji.
function shuffleItems(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const temporaryItem = shuffled[index];
    shuffled[index] = shuffled[randomIndex];
    shuffled[randomIndex] = temporaryItem;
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

// Osvježava gumb za početak igre nakon odabira igre i razine.
function updateStartButton() {
  const ready = selectedGame && selectedLevel;
  startButton.disabled = !ready;
  selectionMessage.textContent = ready ? "Spremno za igru." : "Odaberi igru i razinu.";
}

// Vizualno označava odabranu igru.
function selectGame(gameName) {
  selectedGame = gameName;

  gameOptionButtons.forEach((button) => {
    const selected = button.dataset.game === gameName;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", selected.toString());
  });

  updateStartButton();
}

// Vizualno označava odabranu razinu.
function selectLevel(levelName) {
  selectedLevel = levelName;

  levelButtons.forEach((button) => {
    const selected = button.dataset.level === levelName;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", selected.toString());
  });

  updateStartButton();
}

// Priprema zajedničke elemente ekrana igre.
function prepareGameScreen(gameName) {
  const settings = gameSettings[gameName];

  gameTitle.textContent = settings.title;
  gameInstruction.textContent = settings.instruction;
  gameBoard.innerHTML = "";
  gameBoard.classList.remove("answer-board");
  setMessage("Klikni i riješi zadatak.");
  targetText.classList.add("hidden");
}

// Postavlja prikaz statistike za memory igru.
function showMemoryInfo() {
  pairsInfo.classList.remove("hidden");
  taskInfo.classList.add("hidden");
  correctInfo.classList.add("hidden");
}

// Postavlja prikaz statistike za mini igre.
function showQuestionInfo() {
  pairsInfo.classList.add("hidden");
  taskInfo.classList.remove("hidden");
  correctInfo.classList.remove("hidden");
}

// Pokreće odabranu igru.
function startSelectedGame() {
  if (!selectedGame || !selectedLevel) {
    selectionMessage.textContent = "Odaberi igru i razinu.";
    return;
  }

  currentGame = selectedGame;
  currentLevel = selectedLevel;

  if (currentGame === "memory") {
    startMemoryGame();
    return;
  }

  startQuestionGame();
}

// Stvara karticu za memory igru.
function createMemoryCard(cardData) {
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
  card.addEventListener("click", () => handleMemoryCardClick(card));

  return card;
}

// Priprema kartice za memory igru.
function buildMemoryDeck(pairCount) {
  const selectedLetters = shuffleItems(letters).slice(0, pairCount);
  const cards = [];

  selectedLetters.forEach((item) => {
    cards.push({ pair: item.upper, value: item.upper, type: "upper" });
    cards.push({ pair: item.upper, value: item.lower, type: "lower" });
  });

  return shuffleItems(cards);
}

// Pokreće memory igru.
function startMemoryGame() {
  const settings = gameSettings.memory.levels[currentLevel];

  prepareGameScreen("memory");
  showMemoryInfo();

  totalPairs = settings.pairs;
  matchedPairs = 0;
  attempts = 0;
  selectedCards = [];
  boardLocked = false;

  matchedCountElement.textContent = matchedPairs;
  totalPairsElement.textContent = totalPairs;
  attemptCountElement.textContent = attempts;

  buildMemoryDeck(totalPairs).forEach((cardData) => {
    gameBoard.appendChild(createMemoryCard(cardData));
  });

  showScreen("game");
}

// Otvara memory karticu i provjerava treba li usporediti par.
function handleMemoryCardClick(card) {
  if (boardLocked || card.classList.contains("is-open") || card.classList.contains("is-matched")) {
    return;
  }

  card.classList.remove("is-hidden");
  card.classList.add("is-open");
  selectedCards.push(card);

  if (selectedCards.length === 2) {
    checkMemoryCards();
  }
}

// Provjerava jesu li dvije otvorene memory kartice točan par.
function checkMemoryCards() {
  const [firstCard, secondCard] = selectedCards;
  const sameLetter = firstCard.dataset.pair === secondCard.dataset.pair;
  const differentTypes = firstCard.dataset.type !== secondCard.dataset.type;

  attempts++;
  attemptCountElement.textContent = attempts;

  if (sameLetter && differentTypes) {
    markMemoryCardsAsMatched(firstCard, secondCard);
    return;
  }

  closeMemoryCardsAfterDelay(firstCard, secondCard);
}

// Označava točan memory par i provjerava je li igra završila.
function markMemoryCardsAsMatched(firstCard, secondCard) {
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

// Zatvara netočan memory par nakon kratke pauze.
function closeMemoryCardsAfterDelay(firstCard, secondCard) {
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
    setMessage("Klikni i riješi zadatak.");
  }, 900);
}

// Pokreće jednu od mini igara s pitanjima.
function startQuestionGame() {
  const settings = gameSettings[currentGame].levels[currentLevel];

  prepareGameScreen(currentGame);
  showQuestionInfo();

  totalQuestions = settings.questions;
  correctAnswers = 0;
  attempts = 0;
  currentQuestionIndex = 0;
  questionLetters = shuffleItems(letters).slice(0, totalQuestions);
  boardLocked = false;

  totalTasksElement.textContent = totalQuestions;
  questionTotalElement.textContent = totalQuestions;
  correctCountElement.textContent = correctAnswers;
  attemptCountElement.textContent = attempts;

  showScreen("game");
  renderQuestion();
}

// Prikazuje trenutno pitanje za mini igre.
function renderQuestion() {
  const settings = gameSettings[currentGame].levels[currentLevel];
  currentQuestion = questionLetters[currentQuestionIndex];
  boardLocked = false;

  taskCountElement.textContent = currentQuestionIndex + 1;
  correctCountElement.textContent = correctAnswers;
  attemptCountElement.textContent = attempts;
  setMessage("Klikni i riješi zadatak.");
  targetText.classList.remove("hidden");

  if (currentGame === "clickLetter") {
    targetText.textContent = `Klikni slovo: ${currentQuestion.upper}`;
  } else {
    targetText.textContent = `Pronađi malo slovo za: ${currentQuestion.upper}`;
  }

  gameBoard.innerHTML = "";
  gameBoard.classList.add("answer-board");

  buildQuestionOptions(settings.options).forEach((option) => {
    gameBoard.appendChild(createAnswerButton(option));
  });
}

// Priprema ponuđene odgovore za mini igru.
function buildQuestionOptions(optionCount) {
  const distractors = shuffleItems(
    letters.filter((item) => item.upper !== currentQuestion.upper)
  ).slice(0, optionCount - 1);

  return shuffleItems([currentQuestion, ...distractors]);
}

// Stvara gumb za ponuđeni odgovor.
function createAnswerButton(option) {
  const button = document.createElement("button");
  const value = currentGame === "clickLetter" ? option.upper : option.lower;
  const label = currentGame === "clickLetter" ? `Slovo ${value}` : `Malo slovo ${value}`;

  button.type = "button";
  button.className = `card answer-card ${currentGame === "clickLetter" ? "is-upper" : "is-lower"}`;
  button.dataset.answer = option.upper;
  button.textContent = value;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", () => handleAnswerClick(button));

  return button;
}

// Provjerava odgovor u mini igrama.
function handleAnswerClick(button) {
  if (boardLocked) {
    return;
  }

  const isCorrect = button.dataset.answer === currentQuestion.upper;
  attempts++;
  attemptCountElement.textContent = attempts;

  if (isCorrect) {
    boardLocked = true;
    correctAnswers++;
    correctCountElement.textContent = correctAnswers;
    button.classList.add("is-matched");
    setMessage("Točno!", "correct");
    playSound("correct");

    setTimeout(goToNextQuestionOrEnd, 700);
    return;
  }

  setMessage("Pokušaj ponovno", "wrong");
  playSound("wrong");
}

// Prelazi na sljedeće pitanje ili završava mini igru.
function goToNextQuestionOrEnd() {
  currentQuestionIndex++;

  if (currentQuestionIndex >= totalQuestions) {
    endGame();
    return;
  }

  renderQuestion();
}

// Računa zvjezdice za memory igru prema broju pokušaja.
function getMemoryStars() {
  if (attempts <= totalPairs + 1) {
    return "★★★";
  }

  if (attempts <= totalPairs + 3) {
    return "★★☆";
  }

  return "★☆☆";
}

// Računa zvjezdice za mini igre prema broju pokušaja.
function getQuestionStars() {
  if (attempts <= totalQuestions) {
    return "★★★";
  }

  if (attempts <= totalQuestions + Math.ceil(totalQuestions / 2)) {
    return "★★☆";
  }

  return "★☆☆";
}

// Prikazuje završni ekran s rezultatom za sve igre.
function endGame() {
  if (currentGame === "memory") {
    finalMessage.textContent = `Pronašao/la si sve parove u ${attempts} pokušaja.`;
    starsElement.textContent = getMemoryStars();
  } else {
    finalMessage.textContent = `Riješio/la si ${totalQuestions} zadataka u ${attempts} pokušaja.`;
    starsElement.textContent = getQuestionStars();
  }

  playSound("win");
  showScreen("end");
}

// Vraća korisnika na početni ekran s odabirom igre i razine.
function goToStartScreen() {
  showScreen("start");
}

// Povezivanje gumba s akcijama.
gameOptionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectGame(button.dataset.game);
  });
});

levelButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectLevel(button.dataset.level);
  });
});

startButton.addEventListener("click", startSelectedGame);

backButtons.forEach((button) => {
  button.addEventListener("click", goToStartScreen);
});

playAgainButton.addEventListener("click", () => {
  if (currentGame === "memory") {
    startMemoryGame();
    return;
  }

  startQuestionGame();
});

changeGameButton.addEventListener("click", goToStartScreen);
