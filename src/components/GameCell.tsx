
import type { Player } from "../types/game";

interface GameCellProps {
    value: Player | null;
    onClick: () => void;
    disabled: boolean;
}

function GameCell({ value, onClick, disabled }: GameCellProps) {
    return (
        <button
            className={`game-cell ${value ? `cell-${value.toLowerCase()}` : ""}`}
            onClick={onClick}
            disabled={disabled}
            aria-label={value ? `Cell containing ${value}` : "Empty cell"}
            >
            {value}
        </button>
    );
}

export default GameCell;
