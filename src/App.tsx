
import GameModeSelector from "./components/GameModeSelector";
import GameBoard from "./components/GameBoard";
import ScoreBoard from "./components/ScoreBoard";
import GameResult from "./components/GameResult";
import DifficultySelector from "./components/DifficultySelector";

import { useGame } from "./hooks/useGame";

function App() {
  const {
    board,
    currentPlayer,
    mode,
    difficulty,
    scores,
    winner,
    draw,
    gameOver,
    handleCellClick,
    handleModeChange,
    handleDifficultyChange,
    resetGame,
    resetScores,
  } = useGame();

  return (
    <main className="min-h-screen w-full bg-slate-50 px-4 py-10 text-center sm:px-6 sm:py-14">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center">
        <header className="mb-8">

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Tic<span className="text-indigo-600">Tac</span>Toe
          </h1>
        </header>

        <section className="w-full">
          <GameModeSelector
            mode={mode}
            onModeChange={handleModeChange}
          />

          {mode === "pvc" && (
            <DifficultySelector
              difficulty={difficulty}
              onDifficultyChange={handleDifficultyChange}
            />
          )}
        </section>

        <section className="mt-2 w-full">
          <ScoreBoard scores={scores} />
        </section>

        <section className="mt-5 w-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <GameResult
            winner={winner}
            draw={draw}
            currentPlayer={currentPlayer}
            mode={mode}
          />

          <div className="mt-5">
            <GameBoard
              board={board}
              onCellClick={handleCellClick}
              disabled={
                gameOver ||
                (mode === "pvc" && currentPlayer === "O")
              }
            />
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={resetGame}
              className="rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-md active:translate-y-0"
            >
              Restart Game
            </button>

            <button
              type="button"
              onClick={resetScores}
              className="rounded-xl border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 active:bg-slate-100"
            >
              Reset Scores
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
