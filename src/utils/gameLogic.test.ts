
import { describe, it, expect } from "vitest";
import { checkWinner, isDraw, getRandomMove, getMediumMove, getHardMove } from "./gameLogic";

describe("checkWinner", () => {
    it("should return X when X wins horizontally", () => {
        const board = [
            "X", "X", "X",
            "O", "O", null,
            null, null, null,
        ] as const;

        expect(checkWinner([...board])).toBe("X");
    });

    it("should return O when O wins diagonally", () => {
        const board = [
            "O", "X", "X",
            null, "O", null,
            "X", null, "O",
        ] as const;

        expect(checkWinner([...board])).toBe("O");
    });

    it("should return null when there is no winner", () => {
        const board = [
            "X", "O", "X",
            "O", "X", "O",
            "O", "X", null,
        ] as const;

        expect(checkWinner([...board])).toBeNull();
    });
    });

    describe("isDraw", () => {
    it("should return true when the board is full without a winner", () => {
        const board = [
            "X", "O", "X",
            "X", "O", "O",
            "O", "X", "X",
        ] as const;

        expect(isDraw([...board])).toBe(true);
    });

    it("should return false when there are empty cells", () => {
        const board = [
            "X", "O", "X",
            "O", null, "X",
            "X", "O", null,
        ] as const;

        expect(isDraw([...board])).toBe(false);
    });
    });

    describe("getRandomMove", () => {
    it("should return an available cell", () => {
        const board = [
            "X", null, "O",
            null, "X", null,
            "O", null, "X",
        ] as const;

        const move = getRandomMove([...board]);

        expect([1, 3, 5, 7]).toContain(move);
    });

    it("should return null when the board is full", () => {
        const board = [
            "X", "O", "X",
            "O", "X", "O",
            "O", "X", "X",
        ] as const;

        expect(getRandomMove([...board])).toBeNull();
    });
    });

    describe("getMediumMove", () => {
    it("should win when O has a winning opportunity", () => {
        const board = [
            "O", "O", null,
            "X", "X", null,
            null, null, null,
        ] as const;

        expect(getMediumMove([...board])).toBe(2);
    });

    it("should block X from winning", () => {
        const board = [
            "X", "X", null,
            "O", null, null,
            null, null, null,
        ] as const;

        expect(getMediumMove([...board])).toBe(2);
    });
    });

    describe("getHardMove", () => {
    it("should take a winning move when available", () => {
        const board = [
            "O", "O", null,
            "X", "X", null,
            null, null, null,
        ] as const;

        expect(getHardMove([...board])).toBe(2);
    });

    it("should block X from winning", () => {
        const board = [
            "X", "X", null,
            "O", null, null,
            null, null, null,
        ] as const;

        expect(getHardMove([...board])).toBe(2);
    });

    it("should return null when the board is full", () => {
        const board = [
            "X", "O", "X",
            "X", "O", "O",
            "O", "X", "X",
        ] as const;

        expect(getHardMove([...board])).toBe(null);
    });

});