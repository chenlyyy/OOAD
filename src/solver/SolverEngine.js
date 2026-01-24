/**
 * src/solver/SolverEngine.js
 * 求解引擎：管理并串行执行所有注册的算法策略
 */
import { CandidateGrid } from './SudokuCandidateGrid.js';
import { SolverResult } from './types.js';

// 导入具体策略
import { SimpleSolver } from './strategies/SimpleSolver.js';
import { NakedGroupSolver } from './strategies/NakedGroupSolver.js';
import { XWingSolver } from './strategies/XWingSolver.js';

export class SolverEngine {
    constructor() {
        /**
         * 策略注册表
         * 数组顺序决定了执行优先级
         * 流水线会依次让每个策略处理盘面
         */
        this.strategies = [
            new SimpleSolver(),
            new NakedGroupSolver(2, "Naked Pair"),
            new XWingSolver(),
        ];
    }

    /**
     * 执行完整求解流水线
     * @param {number[][][] | CandidateGrid} inputGrid - 原始盘面数据
     * @returns {SolverResult}
     */
    runPipeline(inputGrid) {
        // 1. 准备阶段：创建工作副本
        // 确保输入的原始数据绝对安全，不被由于引用传递导致的副作用修改
        let workingGrid;
        
        if (inputGrid instanceof CandidateGrid) {
            workingGrid = inputGrid.clone();
        } else {
            // 兼容直接传入原始数组的情况
            workingGrid = CandidateGrid.fromRawData(inputGrid);
        }

        const allOperations = [];

        // 2. 执行阶段：串行流水线
        // 每个策略基于上一个策略修改后的状态继续工作
        workingGrid.resetStepped();
        for (const strategy of this.strategies) {
            
            if (workingGrid.isStepped()) {
                break;
            }

            // 策略执行：原地修改 workingGrid，并返回修改日志
            const ops = strategy.solve(workingGrid);

            // 3. 收集阶段：聚合日志
            if (ops && ops.length > 0) {
                // 补充策略名称并合并
                for (const op of ops) {
                    if (!op.strategy) {
                        op.strategy = strategy.name;
                    }
                    allOperations.push(op);
                }
            }
            

        }

        // 4. 交付阶段：构建并返回结果包
        return new SolverResult(
            workingGrid,    // 所有策略处理完后的盘面
            allOperations,  // 完整的操作审计日志
            workingGrid.isSolved()
        );
    }
}