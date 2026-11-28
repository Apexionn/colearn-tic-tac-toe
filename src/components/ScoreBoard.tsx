
import type { Score } from "../types/game";

interface ScoreBoardProps {
    scores: Score;
}

function ScoreBoard({ scores }: ScoreBoardProps) {
    const scoreItems = [
        {
            label: "Player X",
            value: scores.X,
            color: "text-indigo-600",
            background: "bg-indigo-50",
        },
        {
            label: "Draws",
            value: scores.draws,
            color: "text-slate-700",
            background: "bg-slate-100",
        },
        {
            label: "Player O",
            value: scores.O,
            color: "text-orange-500",
            background: "bg-orange-50",
        },
    ];

    return (
        <div className="grid w-full grid-cols-3 gap-3">
            {scoreItems.map((item) => (
                <div
                key={item.label}
                className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white px-2 py-4 shadow-sm transition-transform duration-200 hover:-translate-y-1 sm:py-5"
                >
                    <span className="text-xs font-semibold text-slate-500 sm:text-sm">
                        {item.label}
                    </span>

                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl font-extrabold sm:h-12 sm:w-12 sm:text-2xl ${item.color} ${item.background}`}>
                        {item.value}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default ScoreBoard;
