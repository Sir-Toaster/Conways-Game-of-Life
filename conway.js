function stepBoard(board) {
    // Empty boards should simply be returned
    if (board.length === 0 || board[0].length === 0) {
        return board;
    }

    const rows = board.length;
    const cols = board[0].length;

    const newBoard = [];

    for (let i = 0; i < rows; i++) {
        const newRow = [];

        for (let j = 0; j < cols; j++) {
            let neighbors = 0;

            for (let x = -1; x <= 1; x++) {
                for (let y = -1; y <= 1; y++) {

                    if (x === 0 && y === 0) {
                        continue;
                    }

                    const neighborRow = i + x;
                    const neighborCol = j + y;

                    if (
                        neighborRow >= 0 &&
                        neighborRow < rows &&
                        neighborCol >= 0 &&
                        neighborCol < cols
                    ) {
                        if (board[neighborRow][neighborCol] === true) {
                            neighbors++;
                        }
                    }
                }
            }

            if (board[i][j] === true) {
                newRow.push(neighbors === 2 || neighbors === 3);
            } else {
                newRow.push(neighbors === 3);
            }
        }

        newBoard.push(newRow);
    }

    return newBoard;
}