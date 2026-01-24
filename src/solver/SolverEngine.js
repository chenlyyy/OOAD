
import { SudokuGrid } from './SudokuCandidateGrid.js';
import { SolverResult } from './types.js';

import { SimpleSolver } from './strategies/SimpleSolver.js';
import { NakedGroupSolver } from './strategies/NakedGroupSolver.js';
import { XWingSolver } from './strategies/XWingSolver.js';

export class SolverEngine {
    constructor() {
        this.strategies = [
            new SimpleSolver(),
            new NakedGroupSolver(2, "Naked Pair"),
            new XWingSolver(),
        ];
    }

    runPipeline(inputGrid) {
        let workingGrid;
        
        if (inputGrid instanceof SudokuGrid) {
            workingGrid = inputGrid.clone();
        } else {
            workingGrid = SudokuGrid.fromRawData(inputGrid);
        }

        const allOperations = [];
        for (const strategy of this.strategies) {

            const ops = strategy.solve(workingGrid);
            if (ops && ops.length > 0) {
                for (const op of ops) {
                    if (!op.strategy) {
                        op.strategy = strategy.name;
                    }
                    allOperations.push(op);
                }
            }
            

        }
        return new SolverResult(
            workingGrid,    
            allOperations,
            workingGrid.isSolved()
        );
    }
}