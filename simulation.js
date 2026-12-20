// TODO your DOM code goes here

const SIZE = 25;

const boardElement = document.getElementById("board");

let board = [];
let timer = null;
const cells = [];

function createCheckerboard() {
    return Array.from({ length: SIZE }, (_, row) =>
        Array.from({ length: SIZE }, (_, col) =>
            (row + col) % 2 === 0
        )
    );
}

for (let row = 0; row < SIZE; row++) {
    const tr = document.createElement("tr");
    const cellRow = [];

    for (let col = 0; col < SIZE; col++) {
        const td = document.createElement("td");
        tr.appendChild(td);
        cellRow.push(td);
    }

    boardElement.appendChild(tr);
    cells.push(cellRow);
}

function renderBoard() {
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            cells[row][col].style.backgroundColor = board[row][col] ? "grey" : "white";
        }
    }
}

function step() {
    board = stepBoard(board);
    renderBoard();
}

function pause() {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;
    }
}

document.getElementById("step").addEventListener("click", step);

document.getElementById("reset").addEventListener("click", () => {
    pause();
    board = createCheckerboard();
    renderBoard();
});

document.getElementById("go").addEventListener("click", () => {
    if (timer !== null) {
        return;
    }

    timer = setInterval(step, 100);
});

document.getElementById("pause").addEventListener("click", pause);

document.getElementById("random").addEventListener("click", () => {
    pause();

    board = Array.from({ length: SIZE }, () =>
        Array.from({ length: SIZE }, () =>
            Math.random() < 0.5
        )
    );

    renderBoard();
});

board = createCheckerboard();
renderBoard();

// once you've replaced conway.js with your solution to the previous assignment
// this will print [[false, true, false], [false, true, false]]
console.log(stepBoard([[false, false, false], [true, true, true], [false, false, false]]));
