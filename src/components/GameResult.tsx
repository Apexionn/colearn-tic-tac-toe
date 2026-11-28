
import type { Player, GameMode } from "../types/game";

interface GameResultProps {
    winner: Player | null;
    draw: boolean;
    currentPlayer: Player;
    mode: GameMode;
}

function GameResult({ winner, draw, currentPlayer, mode }: GameResultProps) {
    const message = winner !== null
        ? mode === "pvc" && winner === "O"
            ? "Computer Wins!"
            : `Player ${winner} Wins!`
        : draw
            ? "It's a Draw!"
            : mode === "pvc"
            ? currentPlayer === "X"
                ? "Your Turn"
                : "Computer is thinking..."
            : `Player ${currentPlayer}'s Turn`;

    const resultColor =  winner === "X"
        ? "text-indigo-600"
        : winner === "O"
            ? "text-orange-500"
            : draw
            ? "text-slate-600"
            : "text-slate-800";

    return (
        <div className="min-h-9 text-center">
        <h2
            aria-live="polite"
            className={`text-xl font-bold tracking-tight transition-colors duration-200 sm:text-2xl ${resultColor}`}
        >
            {message}
        </h2>

        {!gameOverMessage(winner, draw) && (
            <p className="mt-1 text-xs text-slate-400">
            {mode === "pvc" && currentPlayer === "O"
                ? "Computer making move"
                : "Make your move!"
            }
            </p>
        )}
        </div>
    );
}

function gameOverMessage(winner: Player | null, draw: boolean) {
    return winner !== null || draw;
}

export default GameResult;
