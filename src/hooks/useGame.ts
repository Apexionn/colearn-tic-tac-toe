
import { useCallback, useEffect, useState } from "react";
import type { Player, Score, GameMode, GameDifficulty } from "../types/game";
import { checkWinner, isDraw, getRandomMove, getMediumMove, getHardMove } from "../utils/gameLogic";

const STORAGE_KEY = "tic-tac-toe-scores";

const initialScores: Score = {
    X: 0,
    O: 0,
    draws: 0
};

// mengecek kalo angkanya itu integer & lebih besar dari 0
function isValidScore(value: unknown): value is number {
    return (typeof value === "number" && Number.isInteger(value) && value >= 0);
}

function loadScores(): Score {
    const savedScores = localStorage.getItem(STORAGE_KEY);

    if (savedScores === null) {
        return { ...initialScores };
    }

    try {
        const parsedScores: unknown = JSON.parse(savedScores);

        if (
            typeof parsedScores === "object" &&
            parsedScores !== null &&
            "X" in parsedScores &&
            "O" in parsedScores &&
            "draws" in parsedScores &&
            isValidScore(parsedScores.X) &&
            isValidScore(parsedScores.O) &&
            isValidScore(parsedScores.draws)
        ) {
        return {
            X: parsedScores.X,
            O: parsedScores.O,
            draws: parsedScores.draws,
        };
        }
    } catch {
        return { ...initialScores };
    }

    return { ...initialScores };
}

export function useGame() {
    const [board, setBoard] = useState<(Player | null)[]>(Array(9).fill(null));

    const [difficulty, setDifficulty] = useState<GameDifficulty>("medium");

    const [currentPlayer, setCurrentPlayer] = useState<Player>("X");

    const [mode, setMode] = useState<GameMode>("pvp");

    const [scores, setScores] = useState<Score>(loadScores);

    const winner = checkWinner(board);
    const draw = isDraw(board);
    const gameOver = winner !== null || draw;

    // simpan skornya ke localstorage kalo ada perubahan
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    }, [scores]);

    // proses jalan buat player atau computer
    // useCallback dipake biar ga bikin function baru setiap render, jadi kalo dipake di useEffect, si useEffectnya ga bakal jalan (kecuali dependency board dan gameOvernya berubah)
    const processMove = useCallback(
        (index: number, player: Player): void => {
            if (board[index] !== null || gameOver) {
                return;
            }

            const newBoard = [...board];
            newBoard[index] = player;

            const nextWinner = checkWinner(newBoard);
            const nextDraw = isDraw(newBoard);

            // perbarui scoreboardnya kalo ada yg menang atau seri
            if (nextWinner !== null) {
                setScores((previousScores) => ({
                    ...previousScores,
                    [nextWinner]: previousScores[nextWinner] + 1,
                }));
            } else if (nextDraw) {
                setScores((previousScores) => ({
                    ...previousScores,
                    draws: previousScores.draws + 1,
                }));
            }

            setBoard(newBoard);

            // ganti giliran kalo gamenya belum selesai
            if (nextWinner === null && !nextDraw) {
                setCurrentPlayer(player === "X" ? "O" : "X");
            }
        },
        [board, gameOver]
    );

    // handler untuk player 
    const handleCellClick = (index: number): void => {
        if (mode === "pvc" && currentPlayer === "O") {
            return;
        }

        processMove(index, currentPlayer);
    };

    // handler untuk computer
    useEffect(() => {
        if (mode !== "pvc" || currentPlayer !== "O" || gameOver) {
            return;
        }

        const timer = setTimeout(() => {
            let aiMove;

            if (difficulty === "easy") {
                aiMove = getRandomMove(board);
            } else if (difficulty === "medium") {
                aiMove = getMediumMove(board);
            } else {
                aiMove = getHardMove(board);
            }

            if (aiMove !== null) {
                processMove(aiMove, "O");
            }
        }, 600);

        return () => clearTimeout(timer);
    }, [
        mode,
        currentPlayer,
        gameOver,
        board,
        difficulty,
        processMove,
    ]);

    // mengubah gamemodenya
    const handleModeChange = (newMode: GameMode): void => {
        setMode(newMode);
        setBoard(Array(9).fill(null));
        setCurrentPlayer("X");
    };

    // mengubah kesulitan dari computernya
    const handleDifficultyChange = (newDifficulty: GameDifficulty): void => {
        setDifficulty(newDifficulty);
        setBoard(Array(9).fill(null));
        setCurrentPlayer("X");
    };

    // ulang gamenya
    const resetGame = (): void => {
        setBoard(Array(9).fill(null));
        setCurrentPlayer("X");
    };

    // reset scoreboard
    const resetScores = (): void => {
        setScores({ ...initialScores });
    };

    return {
        board,
        currentPlayer,
        mode,
        scores,
        winner,
        draw,
        gameOver,
        difficulty,
        handleCellClick,
        handleModeChange,
        handleDifficultyChange,
        resetGame,
        resetScores,
    };
}
