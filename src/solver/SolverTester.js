import { SolverEngine } from './SolverEngine.js';
import { CandidateGrid } from './SudokuCandidateGrid.js';

export class SolverTester {
    constructor() {
        this.engine = new SolverEngine();
    }

    /**
     * @param {number[][]} simpleGrid 
     * @returns {Object} 
     */
    runTest(simpleGrid) {
        console.time("SolverTimer");
        
        let currentGrid = this._initializeGrid(simpleGrid);
        
        const history = [];
        let round = 1;
        let isStuck = false;

        console.log("=== 开始求解测试 ===");
        this._printGrid(currentGrid);

        while (!currentGrid.isStepped()) {

            const result = this.engine.runPipeline(currentGrid);

            if (result.operations.length === 0) {
                isStuck = true;
                break;
            }

            const roundSummary = {
                round: round,
                opsCount: result.operations.length,
                details: result.operations.map(op => 
                    `[${op.strategy}] R${op.row+1}C${op.col+1} 移除: ${op.val}`
                )
            };
            history.push(roundSummary);

            console.log(`\n--- 第 ${round} 轮执行 ---`);
            console.log(`策略生效: ${result.operations.length} 次`);
            result.operations.slice(0, 3).forEach(op => {
                console.log(`  > ${op.strategy}: R${op.row+1}C${op.col+1} 删除 ${op.val}`);
            });
            if (result.operations.length > 3) console.log("  ... (更多)");

            currentGrid = result.finalGrid;
            round++;
        }

        console.timeEnd("SolverTimer");
        console.log("\n=== 下一步盘面 ===");
        this._printGrid(currentGrid);

        return {
            success: currentGrid.isStepped(),
            status: isStuck ? "STUCK" : "STEPPED",
            totalRounds: round - 1,
            totalOps: history.reduce((sum, h) => sum + h.opsCount, 0),
            history: history,
            finalGrid: currentGrid
        };
    }


    _initializeGrid(simpleGrid) {
        const matrix = [];
        for (let r = 0; r < 9; r++) {
            const rowSets = [];
            for (let c = 0; c < 9; c++) {
                const val = simpleGrid[r][c];
                if (val !== 0) {
                    rowSets.push(new Set([val])); 
                } else {
                    rowSets.push(new Set([1, 2, 3, 4, 5, 6, 7, 8, 9])); 
                }
            }
            matrix.push(rowSets);
        }
        return new CandidateGrid(matrix);
    }

    _printGrid(grid) {
        let output = "-------------------------\n";
        for (let r = 0; r < 9; r++) {
            let rowStr = "| ";
            for (let c = 0; c < 9; c++) {
                const candidates = grid.getCandidates(r, c);
                const display = candidates.length === 1 ? candidates[0] : ".";
                rowStr += display + " ";
                if ((c + 1) % 3 === 0) rowStr += "| ";
            }
            output += rowStr + "\n";
            if ((r + 1) % 3 === 0) output += "-------------------------\n";
        }
        console.log(output);
    }
}