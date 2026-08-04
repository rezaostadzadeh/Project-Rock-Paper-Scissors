const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const resultDiv = document.querySelector(".resultDiv");
const scoreDiv = document.querySelector(".scoreDiv");
let humanScore = 0;
let computerScore = 0;
function getComputerChoice() {

  const randomNumber = Math.random();
  if (randomNumber < 0.33) {
    return "rock";
  } else if (randomNumber < 0.66) {
    return "scissors";
  } else {
    return "paper";
  }
}

function playRound(humanChoice) {
  const computerChoice = getComputerChoice();

  if (humanChoice === computerChoice) {
    resultDiv.textContent = "It's a tie";
    return;
  }

  if (humanChoice === "rock" && computerChoice === "scissors") {
    resultDiv.textContent = "You win! Rock beats scissors";
      humanScore++;
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    resultDiv.textContent = "You win! Scissors beats paper";
    humanScore++;
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    resultDiv.textContent = "You win! Paper beats rock";
    humanScore++;
  } else {
    resultDiv.textContent = `You lose! Computer chose ${computerChoice}`;
    computerScore++;
  }
  scoreDiv.textContent = `Score - You: ${humanScore} | Computer: ${computerScore}`;

  if (humanScore === 5) {
    resultDiv.textContent = "🎉 You won the game!";
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
  } else if (computerScore === 5) {
    resultDiv.textContent = "😢 Computer won the game!";
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
  }
}

rockBtn.addEventListener("click", () => {
  playRound("rock");
});

paperBtn.addEventListener("click", () => {
  playRound("paper");
});

scissorsBtn.addEventListener("click", () => {
  playRound("scissors");
});