
const Gameboard = (function() {
//creating a board
    const board = new Array(9).fill(0);
    const boardDiv = document.querySelector(".board");
    // creating the ui of the
    board.forEach((value, index) => {
    let cell = document.createElement("button");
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

//clear the board
const clearBoard = () => {
    board.forEach((item, index) => board[index] = 0);
}


  return {
    placeMarker,
    getBoard,
   checkWinner,
   clearBoard
  }
})()


function createPlayer(name, marker) {
    return {name, marker}
}


const GameController = (function() {
    // creating the players
    const playerX = createPlayer("Player X", "X")
    const playerO = createPlayer("Players O", "O")
    const turnDiv = document.querySelector(".turn");

    //swap active player
    let activePlayer = playerX;
    const switchTurn = () => {
        if (activePlayer === playerX) {
            activePlayer = playerO;
            turnDiv.textContent = playerO.name;
        } else if (activePlayer === playerO) {
             activePlayer = playerX;
             turnDiv.textContent = playerX.name;
    }}

    const getActivePlayer = () => {
        return activePlayer;
    }


    //play the round
    const playRound = (index) => {
        const validMove = Gameboard.placeMarker(index, activePlayer.marker);
        
        if (validMove === false) return;
        console.log(activePlayer);

        const winner = Gameboard.checkWinner();
        if (winner === "X") { 
            turnDiv.textContent = `${playerX.name} won!`;
            console.log(`${playerX.name} won!`)
            Gameboard.clearBoard();
            return
        } else if (winner === "O") {
            turnDiv.textContent = `${playerO.name} won!`;
            console.log(`${playerO.name} won!`)
            Gameboard.clearBoard();
            return
        } else if (winner === "tie") {
            turnDiv.textContent = "It's a tie!";
            console.log("It's a tie!")
            Gameboard.clearBoard();
            return
        } else if (winner === false) {
            switchTurn();
        }
        
       Gameboard.getBoard();
     }


    // play round by pressing the buttons
     const cells = document.querySelectorAll(".cell");
    cells.forEach((cell) => {
    cell.addEventListener("click", (event) => {
        let activeCell = event.target;
        activeCell.textContent = activePlayer.marker;
        playRound(cell.dataset.index);
    })
});


   return {
    getActivePlayer,
    playRound
  }
})()








