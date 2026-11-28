export type Player = "X" | "O";
export type GameMode = "pvp" | "pvc";
export type GameStatus = "playing" | "won" | "draw";
export type GameDifficulty = "easy" | "medium" | "hard";

export interface Score {
    X: number;
    O: number;
    draws: number;
}