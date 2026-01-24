
export class EliminationOp {
    constructor(row, col, val, strategy) {
        this.row = row;
        this.col = col;
        this.val = val;
        this.strategy = strategy;
    }
}


export class SolverResult {
    constructor(finalGrid, operations, isSolved) {
        this.finalGrid = finalGrid;
        this.operations = operations;
        this.isSolved = isSolved;
    }
}