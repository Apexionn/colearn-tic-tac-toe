
import type { Player } from "../types/game";
import GameCell from "./GameCell";

interface GameBoardProps {
    board: (Player | null)[];
    onCellClick: (index: number) => void;
    disabled: boolean;
}

function GameBoard({ board, onCellClick, disabled }: GameBoardProps) {
    return (
        <div className="mx-auto grid w-full max-w-105 grid-cols-3 gap-3">
            {board.map((cell, index) => (
                <GameCell
                    key={index}
                    value={cell}
                    onClick={() => onCellClick(index)}
                    disabled={disabled || cell !== null}
                />
            ))}
        </div>
    );
}

export default GameBoard;
