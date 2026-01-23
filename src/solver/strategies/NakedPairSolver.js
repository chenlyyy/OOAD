import { NakedGroupSolver } from './NakedGroupSolver.js';

/**
 * 显性数对策略 (Naked Pair Solver)
 * 难度：Medium
 * 继承自显性数组基类，设定 size = 2
 */
export class NakedPairSolver extends NakedGroupSolver {
    constructor() {
        // 调用父类构造函数：大小为 2，名称为 "Naked Pair"
        super(2, "Naked Pair (显性数对)");
    }
    
    // solveCore 已经由父类实现了
}