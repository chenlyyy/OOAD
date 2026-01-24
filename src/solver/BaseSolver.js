/**
 * src/solver/BaseSolver.js
 * 所有算法策略的抽象基类
 */
export class BaseSolver {
    /**
     * @param {string} name - 策略名称 (e.g., "Naked Pair")
     */
    constructor(name) {
        this.name = name;
    }

    /**
     * 策略执行入口（模板方法）
     * @param {import('./SudokuCandidateGrid').CandidateGrid} grid - 可变对象，策略将直接修改此对象
     * @returns {import('./types').EliminationOp[]} - 返回本策略产生的所有操作记录
     */
    solve(grid) {
        // 调用子类具体实现
        const ops = this.solveCore(grid);

        // 防御性编程：确保返回数组
        return Array.isArray(ops) ? ops : [];
    }

    /**
     * 【抽象方法】核心算法逻辑
     * 子类需实现：分析 grid -> 调用 removeCandidate 修改 -> 返回操作日志
     * @param {import('./SudokuCandidateGrid').CandidateGrid} grid 
     * @returns {import('./types').EliminationOp[]}
     */
    solveCore(grid) {
        throw new Error(`Solver [${this.name}] must implement solveCore() method.`);
    }
}