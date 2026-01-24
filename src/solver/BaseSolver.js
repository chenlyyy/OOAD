export class BaseSolver {
    /**
     * @param {string} name
     */
    constructor(name) {
        this.name = name;
    }

    /**
     * @param {import('./SudokuCandidateGrid').CandidateGrid} grid 
     * @returns {import('./types').EliminationOp[]} 
     */
    solve(grid) {
        const ops = this.solveCore(grid);

        return Array.isArray(ops) ? ops : [];
    }

    /**
     * Subclass must implement this method with inplace modification on grid.
     * @param {import('./SudokuCandidateGrid').CandidateGrid} grid 
     * @returns {import('./types').EliminationOp[]}
     */
    solveCore(grid) {
        throw new Error(`Solver [${this.name}] must implement solveCore() method.`);
    }
}