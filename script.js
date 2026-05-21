const playDisplay = document.getElementById("player-choice");
const computerDisplay = document.getElementById("computer-choice");
const resultDisplay = document.getElementById("resultDisplay");

const choices = ["Rock", "Paper", "Scissors"];

let playerScore = 0;
let computerScore = 0;

function Game(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    let result;
    if (playerChoice === computerChoice) {
        result = "IT'S A TIE! 😣";
    } else if (
        (playerChoice === "Rock" && computerChoice === "Scissors") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "YOU WIN! 🥳";
    } else {
        result = "YOU LOSE! 😔";
    }

    playDisplay.textContent = `PLAYER: ${playerChoice}`;
    computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
    resultDisplay.textContent = result;

    // Update scores
    if (result.startsWith("YOU WIN")) {
        playerScore++;
    } else if (result.startsWith("YOU LOSE")) {
        computerScore++;
    }
    const pEl = document.getElementById('playerScore');
    const cEl = document.getElementById('computerScore');
    if (pEl) pEl.textContent = playerScore;
    if (cEl) cEl.textContent = computerScore;

    // Color the result box
    if (result.startsWith("IT'S A TIE")) {
        resultDisplay.style.backgroundColor = "#6c757d"; // gray
    } else if (result.startsWith("YOU WIN")) {
        resultDisplay.style.backgroundColor = "#28a745"; // green
    } else {
        resultDisplay.style.backgroundColor = "#dc3545"; // red
    }
    resultDisplay.style.color = "white";
    resultDisplay.style.border = "2px solid transparent";
}

// Attach listeners to the buttons inside #choices so inline onclick isn't required
const buttons = document.querySelectorAll('#choices button');
if (buttons.length > 0) {
    buttons.forEach((btn, idx) => {
        btn.addEventListener('click', () => Game(choices[idx]));
    });
}

// Reset button handler
const resetBtn = document.getElementById('reset');
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playDisplay.textContent = 'PLAYER: ';
    computerDisplay.textContent = 'COMPUTER: ';
    resultDisplay.textContent = 'RESULT: ';
    resultDisplay.style.backgroundColor = '';
    resultDisplay.style.color = '';
    resultDisplay.style.border = '';
    const pEl = document.getElementById('playerScore');
    const cEl = document.getElementById('computerScore');
    if (pEl) pEl.textContent = playerScore;
    if (cEl) cEl.textContent = computerScore;
}
if (resetBtn) resetBtn.addEventListener('click', resetGame);
