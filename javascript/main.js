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

function getHumanChoice() {
  let userAnswer = prompt("rock, paper, scissors");
  return userAnswer;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log("It's a tie");
      return;
    }

    if (humanChoice === "rock" && computerChoice === "scissors") {
      console.log("You win! Rock beats scissors");
      humanScore++;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
      console.log("You win");
      humanScore++;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
      console.log("You win");
      humanScore++;
    } else {
      console.log("You lose! Computer wins");
      computerScore++;
    }
  }

  for (let i = 0; i < 5; i++) {
    console.log(`Round ${i + 1}:`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  if (humanScore > computerScore) {
    console.log(`You are the winner! Final score: ${humanScore} to ${computerScore}`);
  } else if (computerScore > humanScore) {
    console.log(`Computer wins! Final score: ${computerScore} to ${humanScore}`);
  } else {
    console.log("The game is a tie!");
  }
}

playGame();
