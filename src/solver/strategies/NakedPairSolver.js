import { NakedGroupSolver } from './NakedGroupSolver.js';


export class NakedPairSolver extends NakedGroupSolver {
    constructor() {
        // 调用父类构造函数：大小为 2，名称为 "Naked Pair"
        super(2, "Naked Pair");
    }
    
    // solveCore 已经由父类实现了
}