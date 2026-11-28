
import type { GameMode } from "../types/game";

interface GameModeSelectorProps {
    mode: GameMode;
    onModeChange: (mode: GameMode) => void;
    disabled?: boolean;
}

function GameModeSelector({ mode, onModeChange, disabled = false }: GameModeSelectorProps) {
    const buttonClass = (selected: boolean) => 
        `flex-1 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200
        ${
        selected
            ? "bg-white text-indigo-600 shadow-sm"
            : "text-slate-500 hover:text-slate-800"
        }
        disabled:cursor-not-allowed disabled:opacity-50`;

    return (
        <div className="mx-auto flex w-full max-w-105 gap-2 rounded-2xl bg-slate-100 p-1.5">
            <button
                type="button"
                className={buttonClass(mode === "pvp")}
                onClick={() => onModeChange("pvp")}
                disabled={disabled}
                aria-pressed={mode === "pvp"}
            >
                Player vs Player
            </button>

            <button
                type="button"
                className={buttonClass(mode === "pvc")}
                onClick={() => onModeChange("pvc")}
                disabled={disabled}
                aria-pressed={mode === "pvc"}
            >
                Player vs Computer
            </button>
        </div>
    );
}

export default GameModeSelector;
