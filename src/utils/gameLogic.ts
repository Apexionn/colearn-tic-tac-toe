
import type { Player } from "../types/game";

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

export function checkWinner( board: (Player | null)[] ): Player | null {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a] !== null &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return board[a];
        }
    }

    return null;
}

export function isDraw( board: (Player | null)[] ): boolean {
    return (
        board.every((cell) => cell !== null) &&
        checkWinner(board) === null
    );
}

// ini buat computer yg EASY
export function getRandomMove( board: (Player | null)[] ): number | null {
    // cari semua cell yg kosong
    const availableMoves = board.map((cell, index) => (cell === null ? index : null)).filter((index) => index !== null);

    // return null kalo gaada cell yg kosong
    if (availableMoves.length === 0) {
        return null;
    }

    // pilih random dari cell yg ada
    const randomIndex = Math.floor(Math.random() * availableMoves.length);

    return availableMoves[randomIndex];
}

function findWinningMove( board: (Player | null)[], player: Player ): number | null {
    for (let index = 0; index < board.length; index++) {
        // skip kalo cellnya udah keisi
        if (board[index] !== null) {
            continue;
        }

        const simulatedBoard = [...board];
        simulatedBoard[index] = player;

        // mengecek kalo playernya bisa menang dari move selanjutnya
        if (checkWinner(simulatedBoard) === player) {
            return index;
        }
    }

    return null;
}

// ini buat computer yg MEDIUM
export function getMediumMove( board: (Player | null)[] ): number | null {
    // mengecek kalo computer bisa menang dari move selanjutnya
    const winningMove = findWinningMove(board, "O");

    if (winningMove !== null) {
        return winningMove;
    }

    // ngehalangin player kalo playernya mau menang
    const blockingMove = findWinningMove(board, "X");

    if (blockingMove !== null) {
        return blockingMove;
    }

    // ambil tengah kalo kosong
    if (board[4] === null) {
        return 4;
    }

    // ambil salah satu sudut yg kosong
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter((index) => board[index] === null);

    if (availableCorners.length > 0) {
        const randomIndex = Math.floor(Math.random() * availableCorners.length);
        return availableCorners[randomIndex];
    }

    // pilih acak
    return getRandomMove(board);
}

// ini buat computer yg HARD
function minimax( board: (Player | null)[], isMaximizing: boolean, depth: number ): number {
    const winner = checkWinner(board);

    if (winner === "O") {
        return 10 - depth;
    }

    if (winner === "X") {
        return depth - 10;
    }

    if (isDraw(board)) {
        return 0;
    }

    if (isMaximizing) {
        // computer jalan
        let bestScore = -Infinity;

        for (let index = 0; index < board.length; index++) {
            if (board[index] === null) {
                const newBoard = [...board];
                newBoard[index] = "O";

                const score = minimax(newBoard, false, depth + 1);

                // mencari nilai terbesar dari semua kemungkinan
                bestScore = Math.max(bestScore, score);
            }
        }

        return bestScore;
    } else {
        // player yg jalan
        let bestScore = Infinity;

        for (let index = 0; index < board.length; index++) {
            if (board[index] === null) {
                const newBoard = [...board];
                newBoard[index] = "X";

                const score = minimax(newBoard, true, depth + 1);

                // mencari nilai terkecil dari semua kemungkinan
                bestScore = Math.min(bestScore, score);
            }
        }

        return bestScore;
    }
}

export function getHardMove( board: (Player | null)[] ): number | null {
    let bestScore = -Infinity;
    let bestMove: number | null = null;

    for (let index = 0; index < board.length; index++) {
        if (board[index] === null) {
            const newBoard = [...board];
            newBoard[index] = "O";

            const score = minimax(newBoard, false, 1);

            if (score > bestScore) {
                bestScore = score;
                bestMove = index;
            }
        }
    }

    return bestMove;
}
