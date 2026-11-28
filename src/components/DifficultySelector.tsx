
import type { GameDifficulty } from "../types/game";

interface DifficultySelectorProps {
    difficulty: GameDifficulty;
    onDifficultyChange: (difficulty: GameDifficulty) => void;
}

function DifficultySelector({ difficulty, onDifficultyChange }: DifficultySelectorProps) {
    const difficulties: GameDifficulty[] = ["easy", "medium", "hard"];

    return (
        <div className="mx-auto mt-5 w-full max-w-105">
            <span className="mb-3 block text-sm font-semibold text-slate-500">
                Choose Difficulty
            </span>

            <div className="grid grid-cols-3 gap-2">
                {difficulties.map((level) => {
                    const selected = difficulty === level;

                    return (
                        <button
                            key={level}
                            type="button"
                            className={`
                                rounded-xl border px-3 py-2.5 text-sm font-semibold
                                transition-all duration-200
                                ${ selected 
                                    ? "border-indigo-500 bg-indigo-50 text-indigo-600 shadow-sm" 
                                    : "border-slate-200 bg-white text-slate-500 hover:border-indigo-300 hover:bg-indigo-50/50" 
                                }
                            `}
                            onClick={() => onDifficultyChange(level)}
                            aria-pressed={selected}
                        >
                            {level.charAt(0).toUpperCase() + level.slice(1)}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default DifficultySelector;
