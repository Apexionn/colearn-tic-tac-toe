
import type { Player } from "../types/game";

interface GameCellProps {
    value: Player | null;
    onClick: () => void;
    disabled: boolean;
}

function GameCell({ value, onClick, disabled }: GameCellProps) {
    const cellColor = value === "X" ? "text-indigo-600" : value === "O" ? "text-orange-500" : "text-slate-800";

    return (
        <button
            type="button"
            className={`
                flex aspect-square w-full items-center justify-center
                rounded-2xl border-2 border-slate-200 bg-white
                text-5xl font-extrabold
                shadow-sm
                transition-all duration-200
                hover:border-indigo-300 hover:bg-indigo-50/50
                hover:shadow-md
                active:scale-[0.97]
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-indigo-500
                disabled:cursor-not-allowed
                disabled:hover:translate-y-0
                disabled:hover:shadow-sm
                sm:text-6xl
                ${cellColor}
            `}
            onClick={onClick}
            disabled={disabled}
            aria-label={value ? `Cell containing ${value}` : "Empty cell"}
            >
            {value}
        </button>
    );
}

export default GameCell;
