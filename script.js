

const xScore = document.querySelector("#scoreboard-x");

const oScore = document.querySelector("#scoreboard-o");


document.addEventListener("DOMContentLoaded", pageLoad());


const cells = document.querySelectorAll(".game-square");

    cells.forEach(cell => cell.addEventListener("click", updateCell));


const playAgain = document.querySelector("#button-play-again");

    playAgain.addEventListener("click", restartGame);


const turnTextArea = document.querySelector('#turn')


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

let clickCounter = 0;

let currentPlayer = "X";

turnTextArea.textContent = `${currentPlayer}'s turn`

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

    clickCounter++;

    cellIndex.textContent = currentPlayer;

    fieldArrayActual = [cells[0].textContent, cells[1].textContent, cells[2].textContent, cells[3].textContent, cells[4].textContent, cells[5].textContent, cells[6].textContent, cells[7].textContent, cells[8].textContent];

    checkWinner();

    } else {

        return;

    };

};

function checkWinner() {

    if(clickCounter == 9) {

        tieGame();

        return;

    };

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

        turnTextArea.textContent = `${currentPlayer} wins!`;

        xScore.textContent++;

        localStorage.setItem ("playerX", xScore.textContent);

    } else if(currentPlayer == "O") {

        turnTextArea.textContent = `${currentPlayer} wins!`;

        oScore.textContent++;

        localStorage.setItem ("playerO", oScore.textContent)

    };

    return;

};

function tieGame() {

    running = false;

    turnTextArea.textContent = "Tie game!";

    return;

;}

function restartGame() {

    clickCounter = 0;

    currentPlayer = "X";

    turnTextArea.textContent = `${currentPlayer}'s turn`

    cells.forEach(cell => cell.textContent = "");

    running = true;

};

function pageLoad() {

    running = true;

    xScore.textContent = localStorage.getItem("playerX");

    oScore.textContent = localStorage.getItem("playerO");

};
