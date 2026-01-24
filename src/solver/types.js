/**
 * src/solver/types.js
 * 定义求解器内部及对外交互的核心数据结构
 */

/**
 * 记录一次原子删除操作
 * 用于 UI 层展示“哪一步由哪个策略删除了哪个数”
 */
export class EliminationOp {
    /**
     * @param {number} row - 行索引 (0-8)
     * @param {number} col - 列索引 (0-8)
     * @param {number} val - 被移除的候选数
     * @param {string} strategy - 触发该操作的策略名称
     */
    constructor(row, col, val, strategy) {
        this.row = row;
        this.col = col;
        this.val = val;
        this.strategy = strategy;
    }
}

/**
 * 求解器的最终返回结果包
 * 包含最终盘面状态和推理过程日志
 */
export class SolverResult {
    /**
     * @param {import('./SudokuCandidateGrid').CandidateGrid} finalGrid - 处理完毕后的盘面对象
     * @param {EliminationOp[]} operations - 按执行顺序排列的操作日志
     * @param {boolean} isSolved - 盘面是否已完全解开（每格仅剩1个候选数）
     */
    constructor(finalGrid, operations, isSolved) {
        this.finalGrid = finalGrid;
        this.operations = operations;
        this.isSolved = isSolved;
    }
}