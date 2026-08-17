/*

Tic tac toe

Gameboard
- array of an array (3x3)

- 2 players
- take turns and mark grid
- 3 in a row wins

- function to see who's turn it is
- function to play a marker on grid
- function to check 

*/

const gameBoard = (() => {
  let currentBoard = [];
  const initBoard = () => {
    currentBoard = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
  };

  const updateBoard = (move, currentPlayer) => {
    currentBoard[move[0]][move[1]] = currentPlayer.marker;
  };

  const getBoard = () => {
    return currentBoard;
  };
  let turnNumber = 0;
  const initTurnNum = () => {
    turnNumber = 0;
  };
  const getTurnNum = () => {
    return turnNumber;
  };
  const addTurnNum = () => {
    turnNumber++;
  };
  return {
    initBoard,
    updateBoard,
    getBoard,
    getTurnNum,
    addTurnNum,
    initTurnNum,
  };
})();

//Display Controller
//Create a grid of 3x3
const displayController = (() => {
  const gridContainer = document.createElement("div");
  gridContainer.className = "gridContainer";

  for (let i = 0; i <= 2; i++) {
    for (let j = 0; j <= 2; j++) {
      let newGrid = document.createElement("div");
      newGrid.id = `${i},${j}`;
      newGrid.className = "tttGrid";
      gridContainer.appendChild(newGrid);
    }
  }

  const updateGrid = () => {
    let currentBoard = gameBoard.getBoard();
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        let currentGrid = document.getElementById(`${i},${j}`);
        currentGrid.textContent = currentBoard[i][j];
      }
    }
  };

  const startBtn = document.createElement("button");
  startBtn.textContent = "Start/Restart";
  startBtn.addEventListener("click", () => {
    gameBoard.initBoard();
    gameBoard.initTurnNum();
    updateGrid();
  });
  document.body.append(startBtn);
  document.body.append(gridContainer);

  const displayWin = () => {
    const winBanner = document.createElement("div");
    winBanner.textContent = "You Win!";
    document.body.append(winBanner);
  };
  return { updateGrid, displayWin };
})();

//Update display on move

const players = (() => {
  let players = [];
  const createPlayer = (num, marker) => {
    players.push({ num, marker });
  };
  const getPlayers = (playernum) => {
    return players[playernum];
  };

  return { getPlayers, createPlayer };
})();

//function to run turns
const gameEngine = (() => {
  //Start Game
  gameBoard.initBoard();

  //Create 2 players
  players.createPlayer(1, "X");
  players.createPlayer(2, "O");

  //check if someone won or draw
  const checkWin = (marker, turnNumber) => {
    //get the board, iterate through if Xs or Os in a row, column or diagonal
    //check rows
    const currentBoard = gameBoard.getBoard();
    console.log(`Turn num${gameBoard.getTurnNum()}`);
    for (let i = 0; i < 3; i++) {
      if (
        (currentBoard[i][0] === marker &&
          currentBoard[i][1] === marker &&
          currentBoard[i][2] === marker) ||
        (currentBoard[0][i] === marker &&
          currentBoard[1][i] === marker &&
          currentBoard[2][i] === marker) ||
        (currentBoard[0][0] === marker &&
          currentBoard[1][1] === marker &&
          currentBoard[2][2] === marker) ||
        (currentBoard[0][2] === marker &&
          currentBoard[1][1] === marker &&
          currentBoard[2][0] === marker)
      ) {
        //player wins
        console.log("You win");
        displayController.displayWin();
        return true;
      }
    }
    if (turnNumber == 8) {
      console.log("Draw");
    }
    return false;
  };

  //check if valid move
  const checkMove = (move) => {
    const currentBoard = gameBoard.getBoard();
    //assume fixed grid on display so user can't provide inputs greater than size of grid
    //check only if there isn't another marker in array
    if (currentBoard[move[0]][move[1]]) {
      console.log("Someone already went there");
      return false;
    } else {
      return true;
    }
  };

  const getGrids = document.querySelectorAll(".tttGrid");
  let makeMove;
  let x = 1;

  getGrids.forEach((grid) => {
    grid.addEventListener("click", () => {
      makeMove = grid.id;
      makeMove = makeMove.split(",").map((str) => parseInt(str, 10));
      if (checkMove(makeMove)) {
        //update gameboard
        gameBoard.updateBoard(makeMove, players.getPlayers(x));
        displayController.updateGrid();
        checkWin(players.getPlayers(x).marker, gameBoard.getTurnNum());
        x = x === 1 ? 0 : 1;
        gameBoard.addTurnNum();
      }
    });
  });
})();
