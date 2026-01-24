import { SolverEngine } from './SolverEngine.js';
import { CandidateGrid } from './SudokuCandidateGrid.js';

/**
 * 求解测试器 (Test Runner)
 * 职责：
 * 1. 接收原始题目输入
 * 2. 循环调用 SolverEngine 直到解出或卡死
 * 3. 输出详细的解题步骤分析报告
 */
export class SolverTester {
    constructor() {
        this.engine = new SolverEngine();
    }

    /**
     * 运行测试
     * @param {number[][]} simpleGrid - 9x9 二维数组 (0表示空，1-9表示已知数)
     * @returns {Object} 测试报告
     */
    runTest(simpleGrid) {
        console.time("SolverTimer");
        
        // 1. 初始化：将简单数字矩阵转换为复杂的 CandidateGrid 
        let currentGrid = this._initializeGrid(simpleGrid);
        
        const history = [];
        let round = 1;
        let isStuck = false;

        console.log("=== 开始求解测试 ===");
        this._printGrid(currentGrid);

        // 2. 主循环：反复运行流水线，直到解完或没有任何进展
        while (!currentGrid.isSolved()) {
            
            // 调用引擎跑一轮
            const result = this.engine.runPipeline(currentGrid);
            
            // 检查这一轮有没有产生任何操作
            if (result.operations.length === 0) {
                isStuck = true;
                break; // 卡住了，所有策略都失效
            }

            // 记录这一轮的战果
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

            // 更新当前盘面，准备下一轮
            currentGrid = result.finalGrid;
            round++;
        }

        console.timeEnd("SolverTimer");
        console.log("\n=== 最终盘面 ===");
        this._printGrid(currentGrid);

        // 3. 生成分析结果
        return {
            success: currentGrid.isSolved(),
            status: isStuck ? "STUCK" : "SOLVED",
            totalRounds: round - 1,
            totalOps: history.reduce((sum, h) => sum + h.opsCount, 0),
            history: history,
            finalGrid: currentGrid
        };
    }

    // === 内部辅助方法 ===

    /**
     * 将简单的 0-9 矩阵转换为 CandidateGrid 需要的 Candidates Set 矩阵
     * 逻辑：
     * - 如果是 1-9：Set 只包含该数字
     * - 如果是 0：Set 包含 1-9 所有数字
     */
    _initializeGrid(simpleGrid) {
        const matrix = [];
        for (let r = 0; r < 9; r++) {
            const rowSets = [];
            for (let c = 0; c < 9; c++) {
                const val = simpleGrid[r][c];
                if (val !== 0) {
                    rowSets.push(new Set([val])); // 已知数
                } else {
                    rowSets.push(new Set([1, 2, 3, 4, 5, 6, 7, 8, 9])); // 未知数
                }
            }
            matrix.push(rowSets);
        }
        return new CandidateGrid(matrix);
    }

    /**
     * 在控制台打印可视化的盘面
     */
    _printGrid(grid) {
        let output = "-------------------------\n";
        for (let r = 0; r < 9; r++) {
            let rowStr = "| ";
            for (let c = 0; c < 9; c++) {
                const candidates = grid.getCandidates(r, c);
                // 如果确定了，显示数字；否则显示占位符 '.'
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