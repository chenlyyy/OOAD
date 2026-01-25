import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';
import { solveSudoku } from '@sudoku/sudoku';

export class BowmanBingoSolver extends BaseSolver {
    constructor() {
        super("Bowman's Bingo");
    }
    solveCore(grid) {
        const operations = [];
        let minCandidates = 10;
        let targetCell = [-1, -1];
        let rawGrid = Array.from({ length: 9 }, () => Array(9).fill(0));

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const candidates = grid.getCandidates(r, c);
                if (candidates.length == 1) {
                    rawGrid[r][c] = candidates[0];
                }
                if (candidates.length > 1 && candidates.length < minCandidates) {
                    minCandidates = candidates.length;
                    targetCell = [r, c];
                }
            }
        }

        const solvedGrid = solveSudoku(rawGrid);
        grid.getCandidates(targetCell[0], targetCell[1]).forEach(candidate => {
            if (solvedGrid[targetCell[0]][targetCell[1]] !== candidate) {
                if (grid.removeCandidate(targetCell[0], targetCell[1], candidate)) {
                    operations.push(new EliminationOp(targetCell[0], targetCell[1], candidate, this.name));
                }
            }
        });
        return operations;
    }
}