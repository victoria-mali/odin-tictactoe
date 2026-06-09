
const Gameboard = (function() {
//creating a board
    const board = new Array(9).fill(0);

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


Gameboard.placeMarker(0, "X");
Gameboard.placeMarker(4, "O");
Gameboard.getBoard();