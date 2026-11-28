// Each level is [columns, rows]. The last one is the max size that fits a phone.
const LEVELS = [
  [4, 4],  //  8 pairs
  [4, 5],  // 10 pairs
  [4, 6],  // 12 pairs
  [5, 6],  // 15 pairs
];

let category = "all";
let level = 0;
let firstCard = null;
let secondCard = null;
let moves = 0;
let pairsFound = 0;
let totalPairs = 0;

const board = document.getElementById("board");

// Pick a category on the start screen
document.querySelectorAll("#category-buttons button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    category = btn.dataset.cat;
    level = 0;
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    startLevel();
  });
});

document.getElementById("menu-btn").addEventListener("click", function () {
  document.getElementById("game-screen").classList.add("hidden");
  document.getElementById("start-screen").classList.remove("hidden");
});

document.getElementById("next-btn").addEventListener("click", function () {
  document.getElementById("popup").classList.add("hidden");
  level = (level + 1) % LEVELS.length; // after the last level, start over at level 1
  startLevel();
});

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function startLevel() {
  const cols = LEVELS[level][0];
  const rows = LEVELS[level][1];
  totalPairs = (cols * rows) / 2;
  pairsFound = 0;
  moves = 0;
  firstCard = null;
  secondCard = null;

  // Choose random paintings from the selected category
  let pool = ART.filter(function (art) {
    return category === "all" || art.cats.includes(category);
  });
  const chosen = shuffle(pool.slice()).slice(0, totalPairs);

  // Two cards per painting, shuffled
  const cards = shuffle(chosen.concat(chosen));

  board.innerHTML = "";

  cards.forEach(function (art) {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.file = art.file;
    card.innerHTML =
      '<div class="card-inner">' +
        '<div class="card-back">◆</div>' +
        '<div class="card-front"><img src="assets/images/' + art.file + '" alt=""></div>' +
      "</div>";
    card.addEventListener("click", function () { flipCard(card, art); });
    board.appendChild(card);
  });

  document.getElementById("level-text").textContent = "Level " + (level + 1);
  document.getElementById("caption").textContent = "";
  updateMoves();
  sizeBoard();
}

// Make the cards as big as possible while the whole grid still fits on screen
function sizeBoard() {
  const area = document.getElementById("board-area");
  const gap = 5;
  const spaceW = area.clientWidth - 20; // minus side padding
  const spaceH = area.clientHeight;
  let cols = LEVELS[level][0];
  let rows = LEVELS[level][1];
  // On a wide screen (like a phone turned sideways), turn the grid sideways too
  if (spaceW > spaceH) [cols, rows] = [rows, cols];
  const widthFromW = (spaceW - gap * (cols - 1)) / cols;
  const widthFromH = (spaceH - gap * (rows - 1)) / rows; // cards are square
  const cardW = Math.floor(Math.min(widthFromW, widthFromH, 140)); // 140px max on big screens
  board.style.gridTemplateColumns = "repeat(" + cols + ", " + cardW + "px)";
}

// Re-fit the board when the window resizes or the phone rotates
window.addEventListener("resize", sizeBoard);

function flipCard(card, art) {
  // Ignore clicks while two cards are showing, or on already-flipped cards
  if (secondCard || card.classList.contains("flipped")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves++;
  updateMoves();

  if (firstCard.dataset.file === secondCard.dataset.file) {
    // It's a match!
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    document.getElementById("caption").textContent =
      art.title + " — " + art.artist + (art.date ? ", " + art.date : "");
    firstCard = null;
    secondCard = null;
    pairsFound++;
    if (pairsFound === totalPairs) setTimeout(levelComplete, 600);
  } else {
    // Not a match: flip them back after a moment
    setTimeout(function () {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard = null;
      secondCard = null;
    }, 900);
  }
}

function updateMoves() {
  document.getElementById("moves-text").textContent = "Moves: " + moves;
}

function levelComplete() {
  const lastLevel = level === LEVELS.length - 1;
  document.getElementById("popup-title").textContent =
    lastLevel ? "Masterpiece!" : "Level " + (level + 1) + " complete!";
  document.getElementById("popup-text").textContent =
    "You found all " + totalPairs + " pairs in " + moves + " moves." +
    (lastLevel ? " You beat the final level!" : "");
  document.getElementById("next-btn").textContent = lastLevel ? "Play Again" : "Next Level";
  document.getElementById("popup").classList.remove("hidden");
}
