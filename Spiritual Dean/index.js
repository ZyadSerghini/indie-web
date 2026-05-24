const audio = document.getElementById('music');

document.addEventListener("click", function() {
	audio.play();
});

enterBtn = document.getElementById("enterButton");

enterBtn.addEventListener("click", () => {
	enterBtn.classList.add("fade-out");
	enterBtn.style.cursor = "default";
    document.getElementById("contentWrapper").classList.remove("hidden");
});


document.getElementById("svg1").style.opacity = "0.5";
document.getElementById("svg2").style.opacity = "0.5";
document.getElementById("svg3").style.opacity = "0.5";

const valid = [false, false, false]

// Puzzle 1-------------------------------------------------------------------------------------------------------
const squares = Array.from(document.querySelectorAll(".puzzle1 .square"));
squares.forEach((sq, i) => sq.setAttribute("data-index", i));

  // The single source of truth for which squares have been clicked.
const checked = new Array(squares.length).fill(false);

function check_squares() {
    for (let i = 0; i < checked.length; i++){
        if (!checked[i]){
            document.getElementById('debug').innerHTML = '';
			valid[0] = false;
			document.getElementById("svg1").style.opacity = "0.5";
            return ;  
        } 
    }
    document.getElementById("svg1").style.opacity = "1";
	valid[0] = true;
	checkAllSolved();
}


  function toggleSquare(square) {
    if (!square) return; // in case of undefined neighbor
    if (square.classList.contains("on")) {
      square.classList.remove("on");
      square.classList.add("off");
    } else {
      square.classList.remove("off");
      square.classList.add("on");
    }
  }




  function handleClick(e) {
    const square = e.currentTarget;
    const idx = Number(square.getAttribute("data-index"));

    // Toggle the clicked square
    toggleSquare(square);
    checked[idx] = !checked[idx]

    // Toggle adjacent squares
    const left = squares[(idx - 1 + squares.length) % squares.length];
    checked[(idx - 1 + squares.length) % squares.length] = !checked[(idx - 1 + squares.length) % squares.length]

    const right = squares[(idx + 1) % squares.length];
    checked[(idx + 1) % squares.length] = !checked[(idx + 1) % squares.length]

    if (left) toggleSquare(left);
    if (right) toggleSquare(right);
    check_squares()
};

  // Add click listeners
  squares.forEach((sq) => {
    sq.addEventListener("click", handleClick);
});


// Puzzle 2-------------------------------------------------------------------------------------------------------

const puzzle = document.getElementById('slide');
const size = 3;
const emptyIndex = size * size - 1; // bottom-right empty

let board = [5, 3, 0, 6, 1, 4, 2, 7, 8];//[0, 1, 2, 3, 4, 5, 6, 7, 8]

// ---- Pick a random one ----
//let board = solvableBoards[Math.floor(Math.random() * solvableBoards.length)];

// Shuffle board (optional, this example uses random shuffle)
//board.sort(() => Math.random() - 0.5);

// Create DOM tiles
board.forEach((i) => {
  const div = document.createElement('div');
  div.classList.add('tile');
  if (i === emptyIndex) div.classList.add('empty');
  const x = (i % size) * -100;
  const y = Math.floor(i / size) * -100;
  div.style.backgroundPosition = `${x}px ${y}px`;
  div.dataset.value = i;
  puzzle.appendChild(div);
});

// helper: get empty position in logical board
function getEmptyPos() {
  return board.indexOf(emptyIndex);
}

// helper: can tile move into empty
function canMove(from, to) {
  const diff = Math.abs(from - to);
  return (diff === 1 && Math.floor(from / size) === Math.floor(to / size)) || diff === size;
}

// check if puzzle solved (secure)
function isSolved(board) {
	for (let i = 0; i < board.length - 1; i++) {
		if (board[i] !== i){
			document.getElementById("svg2").style.opacity = "0.5";
			valid[1] = false;
			return false;
  		}
	return true;
	}
}

// DOM swap helper
function swapElements(parent, i, j) {
  const children = Array.from(parent.children);
  const el1 = children[i];
  const el2 = children[j];
  if (!el1 || !el2) return;
  const placeholder = document.createElement('div');
  parent.replaceChild(placeholder, el1);
  parent.replaceChild(el1, el2);
  parent.replaceChild(el2, placeholder);
}

// click logic
puzzle.addEventListener('click', (e) => {
  const tiles = Array.from(puzzle.children);
  const clickedIndex = tiles.indexOf(e.target);
  const emptyPos = getEmptyPos();

  if (canMove(clickedIndex, emptyPos)) {
    // update logical state
    [board[clickedIndex], board[emptyPos]] = [board[emptyPos], board[clickedIndex]];

    // update DOM
    swapElements(puzzle, clickedIndex, emptyPos);

    // check completion (pure JS, not HTML-based)
    if (isSolved(board)) {
    	valid[1] = true;
		document.getElementById("svg2").style.opacity = "1";
		checkAllSolved();
    }
  }
});

// Puzle 3----------------------------------------------------------

// --------------------------------------
// MASTER RUNE ARRAY (10 total)
// --------------------------------------
const runes = [
  "ehwaz.png",
  "naudhiz.png",
  "isa.png",
  "dagaz.png",
  "ingwaz.png",
  "mannaz.png",
  "pertos.png",
  "jera.png",
  "gebo.png",
  "berkanan.png"
];


// --------------------------------------
// CURRENT CODEX STATE (stores indices)
// --------------------------------------
let codexState = [0, 0, 0, 0, 0];

// --------------------------------------
// THE CORRECT SOLUTION (adjust freely)
// --------------------------------------
const correctSolution = [
    runes.indexOf("dagaz.png"),
    runes.indexOf("isa.png"),
    runes.indexOf("jera.png"),
    runes.indexOf("mannaz.png"), 
    runes.indexOf("pertos.png")
];

// --------------------------------------
// SHIFT RUNE ON CLICK
// --------------------------------------
function shiftRune(target, direction) {
    const total = runes.length;

    // Shift index cyclically
    codexState[target] =
        (codexState[target] + direction + total) % total;

    // Update displayed image
    const circle = document.querySelector(
        `.circle[data-index="${target}"] .rune-img`
    );
    circle.src = 'images/runes/' + runes[codexState[target]];

    // Auto-check after every change
    autoCheckSolution();
}

// --------------------------------------
// AUTOMATIC CHECK
// --------------------------------------
function autoCheckSolution() {
    for (let i = 0; i < codexState.length; i++) {
        if (codexState[i] !== correctSolution[i]) {
			valid[2] = false;
			document.getElementById("svg3").style.opacity = "0.5";
            return; // Not solved yet
        }
    }

    valid[2] = true;
	document.getElementById("svg3").style.opacity = "1";
	checkAllSolved();
}


//___________________________-

function isSolvable(board) {
    // Flatten the board and remove the blank tile (0)
    const flattened = board.filter(n => n !== 8);
    
    let inversions = 0;
    for (let i = 0; i < flattened.length; i++) {
        for (let j = i + 1; j < flattened.length; j++) {
            if (flattened[i] > flattened[j]) inversions++;
        }
    }

    // For 3x3 board, solvable if inversions is even
    return inversions % 2 === 0;
}

// Example usage
/*
solvableBoards.forEach((b, i) => {
    console.log(`Board ${i + 1} is ${isSolvable(b) ? 'solvable ✅' : 'unsolvable ❌'}`);
});*/


// Check all -------------------------------

function checkAllSolved() {
    if (valid[0] && valid[1] && valid[2]) {

        // Prevent multiple paragraphs from stacking
        if (!document.getElementById("victoryMsg")) {

            const p = document.createElement("p");
			p.classList.add("message");
            p.id = "victoryMsg";
            p.innerHTML = "You have crossed the threshold that few ever notice, let alone dare to walk.<br>The puzzles were only lanterns along a deeper path, and you followed their light with quiet resolve.<br>Now the veil parts just a little, inviting you onward with a knowing smile.";

			

            // Append to end of body or any container you prefer
            document.body.appendChild(p);

            // --- Create the DOOR div ---
            const doorDiv = document.createElement("div");
            doorDiv.id = "door";

            const img = document.createElement("img");
            img.src = "images/door.png";
            img.alt = "The Door";

            doorDiv.appendChild(img);

			doorDiv.addEventListener("click", () => {
    			window.location.href = "nextpage.html";  // ← change this to your page
			});
            document.body.appendChild(doorDiv);
        }
    }
}
