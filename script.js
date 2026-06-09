
const Gameboard = (function() {
//creating a board
    const board = new Array(9).fill(null);

// placing a marker
  const placeMarker = (index, marker) => {
    board[index] = marker;
  }

// showing the board
  const getBoard = () => {
    console.log(board);
  }
  
  return {
    placeMarker,
    getBoard
  }
})()

Gameboard.placeMarker(0, "X")
Gameboard.placeMarker(4, "O")
Gameboard.getBoard()


function createPlayer(name, marker) {
    return {name, marker}
}


const Gamecontroller = (function() {
    // creating the players
    const playerX = createPlayer("Player X", "X")
    const playerO = createPlayer("Players O", "O")

    //swap active player
    let activePlayer = playerX;
    const switchTurn = () => {
        if (activePlayer === playerX) {
            activePlayer = playerO;
        } else 
            activePlayer = playerX;
    }

    const getActivePlayer = () => {
        return activePlayer;
    }
    
    //play the round
    const playRound =  (index) => {
        Gameboard.placeMarker(index, activePlayer.marker);
        switchTurn();
        Gameboard.getBoard()
    }

   return {
    getActivePlayer,
    playRound
  }
})()