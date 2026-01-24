export class EliminationOp {
    /**
     * @param {number} row 
     * @param {number} col
     * @param {number} val 
     * @param {string} strategy 
     */
    constructor(row, col, val, strategy) {
        this.row = row;
        this.col = col;
        this.val = val;
        this.strategy = strategy;
    }
}


export class SolverResult {
    /**
     * @param {import('./SudokuCandidateGrid').CandidateGrid} finalGrid 
     * @param {EliminationOp[]} operations 
     * @param {boolean} isSolved
     */
    constructor(finalGrid, operations, isSolved) {
        this.finalGrid = finalGrid;
        this.operations = operations;
        this.isSolved = isSolved;
    }
}