import { CandidateGrid } from './SudokuCandidateGrid.js';
import { SolverResult } from './types.js';

// Strategy imports
import { SimpleSolver } from './strategies/SimpleSolver.js';
import { HiddenSingleSolver } from './strategies/HiddenSingleSolver.js';
import { NakedGroupSolver } from './strategies/NakedGroupSolver.js';
import { HiddenGroupSolver } from './strategies/HiddenGroupSolver.js';
import { IntersectionSolver } from './strategies/IntersectionSolver.js';
import { XWingSolver } from './strategies/XWingSolver.js';
// import { BowmanBingoSolver } from './strategies/BowmanBingoSolver.js';

export class SolverEngine {
    constructor() {
        /**
         * Strategy registry
         * The order of the array determines the execution priority
         */
        this.strategies = [
            // new SimpleSolver(),
            // new HiddenSingleSolver(),
            // new NakedGroupSolver(2, "Naked Pair"),
            // new HiddenGroupSolver(2, "Hidden Pair"),
            // new NakedGroupSolver(3, "Naked Triple"),
            // new HiddenGroupSolver(3, "Hidden Triple"),
            new IntersectionSolver(),
            // new XWingSolver(),
            // new NakedGroupSolver(4, "Naked Quad"),
            // new HiddenGroupSolver(4, "Hidden Quad"),
            // new BowmanBingoSolver(),
        ];
    }

    /**
     * @param {number[][][] | CandidateGrid} inputGrid
     * @returns {SolverResult}
     */
    runPipeline(inputGrid) {
        let workingGrid;
        
        if (inputGrid instanceof CandidateGrid) {
            workingGrid = inputGrid.clone();
        } else {
            workingGrid = CandidateGrid.fromRawData(inputGrid);
        }

        const allOperations = [];
        workingGrid.resetStepped();
        for (const strategy of this.strategies) {
            
            if (workingGrid.isStepped()) {
                break;
            }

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