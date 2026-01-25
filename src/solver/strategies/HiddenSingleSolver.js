import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';

export class HiddenSingleSolver extends BaseSolver {
    constructor() {
        super('Hidden Single');
    }

    solveCore(grid) {
        const operations = [];
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (grid.getCandidatesSet(r, c).size === 1) continue; 
                const candidates = grid.getCandidates(r, c);
                for (const candidate of candidates) {
                    if (this.checkInRow(grid, r, c, candidate)) continue;

                    if (this.checkInCol(grid, r, c, candidate)) continue;

                    if (this.checkInBox(grid, r, c, candidate)) continue;

                    for (let val of candidates) {
                        if (val !== candidate) {
                            if (grid.removeCandidate(r, c, val)) {
                                operations.push(new EliminationOp(r, c, val, this.name));
                            }
                        }
                    }
                    return operations;
                }
            }
        }
        return operations;
    }

    checkInRow(grid, row, col, candidate) {
        for (let c = 0; c < 9; c++) {
            if (c!==col && grid.getCandidatesSet(row, c).has(candidate)) return true;
        }
        return false;
    }

    checkInCol(grid, row, col, candidate) {
        for (let r = 0; r < 9; r++) {
            if (r!==row && grid.getCandidatesSet(r, col).has(candidate)) return true;
        }
        return false;
    }

    checkInBox(grid, row, col, candidate) {
        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;
        for (let r = startRow; r < startRow + 3; r++) {
            for (let c = startCol; c < startCol + 3; c++) {
                if ((r !== row || c !== col) && grid.getCandidatesSet(r, c).has(candidate)) return true;
            }
        }
        return false;
    }
}