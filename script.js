

const cells = document.querySelectorAll(".game-square");

    cells.forEach(cell => cell.addEventListener("click", updateCell));


document.addEventListener("DOMContentLoaded", startGame());


const playAgain = document.querySelector("#button-play-again");

    playAgain.addEventListener("click", restartGame);


const turnTextArea = document.querySelector('#turn')


const xScore = document.querySelector("#scoreboard-x");

const oScore = document.querySelector("#scoreboard-o");


const winCondtions = [

/* rows */

    [0, 1, 2],

    [3, 4, 5],

    [6, 7, 8],

/* columns */

    [0, 3, 6],

    [1, 4, 7],

    [2, 5, 8],

/* Across */

    [0, 4, 8],

    [2, 4, 6],

];

const fieldArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let currentPlayer = "X";

turnTextArea.textContent = `${currentPlayer}'s turn`

function startGame() {

    running = true;

};

function switchPlayer() {

    if(currentPlayer == 'X') {

        currentPlayer = 'O';

        return turnTextArea.textContent = `${currentPlayer}'s turn`;

    }else if (currentPlayer == 'O') {
        
        currentPlayer = 'X';

        return turnTextArea.textContent = `${currentPlayer}'s turn`;

    };

};

function updateCell() {

    cellIndex = this;

    if(running == true && cellIndex.textContent == "") {

    cellIndex.textContent = currentPlayer;

    fieldArrayActual = [cells[0].textContent, cells[1].textContent, cells[2].textContent, cells[3].textContent, cells[4].textContent, cells[5].textContent, cells[6].textContent, cells[7].textContent, cells[8].textContent];

    checkWinner();

    } else {

        return;

    };

};

console.log(winCondtions.length, winCondtions[2]);

function checkWinner() {

    for(let i = 0; i < winCondtions.length; i++) {

        let condtion = winCondtions[i];

        let cellA = fieldArrayActual[condtion[0]];

        let cellB = fieldArrayActual[condtion[1]];

        let cellC = fieldArrayActual[condtion[2]];

        if(cellA == "" || cellB == "" || cellC == "") {

            continue;

        } else if (cellA == cellB && cellB == cellC) {

            running = false;

            tallyScore();

            return;

        };

    };

    switchPlayer();

};

function tallyScore() {

    if(currentPlayer == "X") {

        xScore.textContent++;

    } else if(currentPlayer == "O") {

        oScore.textContent++;

    };

    return;

};

function restartGame() {

    console.log("Button was clicked!");

    currentPlayer = "X";

    turnTextArea.textContent = `${currentPlayer}'s turn`

    startGame();

};
