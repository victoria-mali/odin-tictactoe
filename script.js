const Gameboard = (function() {

//creating a board
    const board = new Array(9).fill(0);
    let boardDiv = document.querySelector(".board");
    let cell;


    // creating the ui of the board
    board.forEach((value, index) => {
    cell = document.createElement("button");
    cell.classList.add("cell");
    cell.dataset.index = index;
    boardDiv.appendChild(cell);
    })
    

// placing a marker
  const placeMarker = (index, marker) => {
    if (board[index] === 0) {
     board[index] = marker;
    } else {
        console.log("Choose an available space!")
        return false; 
    }
  }


// showing the board
  const getBoard = () => {
    console.log(board);
  }


  const winningCombinations = [
[0, 1, 2], [3, 4, 5], [6, 7, 8], 
[0, 3, 6], [1, 4, 7], [2, 5, 8], 
[0, 4, 8], [2, 4, 6]
]

//check win
const checkWinner = () => {
    for (let i = 0; i < winningCombinations.length; i++) {
        const combo = winningCombinations[i];
        if (board[combo[0]] !== 0 && combo.every((number) => board[number] === board[combo[0]])) {
            return board[combo[0]];
        } 
    }

    if (board.every(cell => cell !== 0)) {
        return "tie";
    }

    return false;
}
    const cells = document.querySelectorAll(".cell");

    //clear the board
    const clearBoard = () => {
    board.forEach((item, index) => board[index] = 0);
}


  return {
    placeMarker,
    getBoard,
    clearBoard,
   checkWinner,
  }
})()


function createPlayer(name, marker) {
    return {name, marker}
}


const GameController = (function() {
    // creating the players
      const dialog =  document.getElementById("dialog");
  const player1 = document.getElementById("player1");
  const player2 = document.getElementById("player2");
  const submitBtn = document.querySelector(".submit-btn");
  dialog.showModal();

let playerX;
let playerO;
let activePlayer;
 const turnDiv = document.querySelector(".turn");


const form = document.querySelector("dialog form");
form.addEventListener("submit", (event) => {
    let inputPlayer1 = player1.value;
    let inputPlayer2 = player2.value;
    playerX = createPlayer(inputPlayer1, "X");
    playerO = createPlayer(inputPlayer2, "O");
    activePlayer = playerX;
    turnDiv.textContent = `${playerX.name}'s turn`;
    dialog.close();
})

   
    //swap active player
    const switchTurn = () => {
        if (activePlayer === playerX) {
            activePlayer = playerO;
            turnDiv.textContent = `${playerO.name}'s turn`
        } else if (activePlayer === playerO) {
             activePlayer = playerX;
             turnDiv.textContent = `${playerX.name}'s turn`;
    }}

    const getActivePlayer = () => {
        return activePlayer;
    }

    const cells = document.querySelectorAll(".cell");

    // disable buttons after game is over
    const disableCells = () => {
        cells.forEach(cell => cell.disabled = true);
    }

    //play the round
    const playRound = (index) => {
        const validMove = Gameboard.placeMarker(index, activePlayer.marker);
        
        if (validMove === false) return;
        cells[index].textContent = activePlayer.marker;

        const winner = Gameboard.checkWinner();
        if (winner === "X") { 
            turnDiv.textContent = `${playerX.name} won!`;
            disableCells();
            return
        } else if (winner === "O") {
            turnDiv.textContent = `${playerO.name} won!`;
            disableCells();

            return
        } else if (winner === "tie") {
            turnDiv.textContent = "It's a tie!";
            disableCells();
            return
        } else if (winner === false) {
            switchTurn();
        } 
        
       Gameboard.getBoard();
     }


    // play round by pressing the buttons
    cells.forEach((cell) => {
    cell.addEventListener("click", (event) => {
        playRound(Number(cell.dataset.index));
    })

});

    //clear the board
const clearBoard = () => {
    Gameboard.clearBoard();
    cells.forEach((cell, index) => {
    cell.textContent = "";
})
}

 // start new game 
const startNewGame = () => {
    let boardDiv = document.querySelector(".board");
    const newGameBtn = document.querySelector(".new-game-btn");

    newGameBtn.addEventListener("click", (event) => {
    clearBoard();
    cells.forEach(cell => cell.disabled = false);
    activePlayer = playerX;
    turnDiv.textContent = `${playerX.name}'s turn`;
  })
}

 startNewGame();


   return {
    getActivePlayer,
    playRound
  }
})()








