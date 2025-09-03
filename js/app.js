/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


/*---------------------------- Variables (state) ----------------------------*/
let board;
let turn;
let winner;
let tie;


/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll(".sqr");
const messageEl = document.getElementById('message');
const resetBtn = document.getElementById('reset-button');

console.log(squareEls);
console.log(messageEl);


/*-------------------------------- Functions --------------------------------*/
function init() {
    console.log("Initializing the game..."); 
    board = ["", "", "", "", "", "", "", "", ""];
    turn = "X";
    winner = false;
    tie = false;

    render();
}

function render() {
    updateBoard();
    updateMessage();
}

function updateBoard() {
    board.forEach((val, idx) => {
        squareEls[idx].textContent = val;
    });
}

function updateMessage() {
    if (!winner && !tie) {
        messageEl.textContent = `It's ${turn}'s turn`;
    } else if (!winner && tie) {
        messageEl.textContent = "It's a tie!";
    } else {
        messageEl.textContent = `${winner} wins!`;
    }
}

function handleClick(evt) {
    const square = evt.target;
    if (!square.classList.contains('sqr')) return;

    const sqrInx = Number(square.id);

    if (isNaN(sqrInx) || board[sqrInx] !== "" || winner) return;

    placePiece(sqrInx);
    checkForWinner();
    checkForTie();
    switchTurn();
    render();
}

function placePiece(idx) {
    board[idx] = turn;
    console.log(board);
}

function checkForWinner() {
    winningCombos.forEach(combo => {
        const [a, b, c] = combo;
        if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
            winner = turn;
            console.log(`${board[a]} wins!`);
        }
    });
}

function checkForTie() {
    if (winner) return;

    if (board.every(cell => cell !== "")) {
        tie = true;
        console.log("It's a tie!");
    }
}

function switchTurn() {
    if (winner) return;
    turn = turn === "X" ? "O" : "X";
    console.log(`It's now ${turn}'s turn`);
}


/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach(sqr => sqr.addEventListener('click', handleClick));
resetBtn.addEventListener('click', init);

/*-------------------------------- Initial Call ------------------------------*/
// init();



