import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';

export class XWingSolver extends BaseSolver {
    constructor() {
        super("X-Wing");
    }

    solveCore(grid) {
        const ops = [];
        
        for (let digit = 1; digit <= 9; digit++) {
            this.checkRows(grid, digit, ops);
            //  checkCols(grid, digit, ops)
        }

        return ops;
    }

    checkRows(grid, digit, ops) {
        // potentialRows[rowIndex] = [col1, col2] (该数字只在这两列出现)
        const potentialRows = [];

        for (let r = 0; r < 9; r++) {
            const colsWithDigit = [];
            for (let c = 0; c < 9; c++) {
                if (grid.getCandidatesSet(r, c).has(digit)) {
                    colsWithDigit.push(c);
                }
            }
            if (colsWithDigit.length === 2) {
                potentialRows.push({ r, cols: colsWithDigit });
            }
        }

        if (potentialRows.length < 2) return;

        for (let i = 0; i < potentialRows.length; i++) {
            for (let j = i + 1; j < potentialRows.length; j++) {
                const rowA = potentialRows[i];
                const rowB = potentialRows[j];

                if (rowA.cols[0] === rowB.cols[0] && rowA.cols[1] === rowB.cols[1]) {
                    const c1 = rowA.cols[0];
                    const c2 = rowA.cols[1];
                    const rowsInvolved = [rowA.r, rowB.r];
                    this.eliminateInCols(grid, [c1, c2], rowsInvolved, digit, ops);
                }
            }
        }
    }

    eliminateInCols(grid, cols, rowsToSkip, digit, ops) {
        for (const c of cols) {
            for (let r = 0; r < 9; r++) {
                if (rowsToSkip.includes(r)) continue;
                if (grid.removeCandidate(r, c, digit)) {
                    ops.push(new EliminationOp(r, c, digit, this.name));
                }
            }
        }
    }
}