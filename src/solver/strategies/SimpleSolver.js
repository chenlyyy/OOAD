import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';

/**
 * 唯余法 / 显性单一数 (Naked Single Solver)
 * 逻辑：如果某格只有一个候选数，那么该单元（行、列、宫）内的其他格子都不能填这个数。
 */
export class SimpleSolver extends BaseSolver {
    constructor() {
        super("Naked Single (唯余法)");
    }

    /**
     * @param {import('../SudokuCandidateGrid.js').SudokuGrid} grid 
     * @returns {EliminationOp[]}
     */
    solveCore(grid) {
        const operations = [];
        let madeChanges = false;

        // 这是一个“传播型”策略，我们希望在一个步骤里尽可能把能推导的都推导完
        // 所以使用 do-while 循环，直到没有新的消除产生为止
        do {
            madeChanges = false;

            // 遍历所有格子
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    // 1. 获取该格候选数
                    const candidates = grid.getCandidatesSet(r, c);

                    // 2. 只有当候选数数量为 1 时，才触发传播逻辑
                    if (candidates.size === 1) {
                        const val = candidates.values().next().value; // 获取这唯一的数
                        
                        // 3. 尝试从该格的 Peers (行、列、宫) 中移除这个数
                        if (this.eliminateFromPeers(grid, r, c, val, operations)) {
                            madeChanges = true;
                        }
                    }
                }
            }
        } while (madeChanges);

        return operations;
    }

    /**
     * 辅助方法：从相关联的行、列、宫中移除指定值
     */
    eliminateFromPeers(grid, r, c, val, ops) {
        let changed = false;

        // A. 处理行 (Row)
        for (let k = 0; k < 9; k++) {
            if (k !== c) { // 跳过自己
                if (grid.removeCandidate(r, k, val)) {
                    ops.push(new EliminationOp(r, k, val, this.name));
                    changed = true;
                }
            }
        }

        // B. 处理列 (Col)
        for (let k = 0; k < 9; k++) {
            if (k !== r) { // 跳过自己
                if (grid.removeCandidate(k, c, val)) {
                    ops.push(new EliminationOp(k, c, val, this.name));
                    changed = true;
                }
            }
        }

        // C. 处理宫 (Box)
        const startR = Math.floor(r / 3) * 3;
        const startC = Math.floor(c / 3) * 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const targetR = startR + i;
                const targetC = startC + j;
                // 跳过自己 (已经在行列处理中可能包含，但为了安全再判断一次行列不同)
                if (targetR !== r && targetC !== c) {
                    if (grid.removeCandidate(targetR, targetC, val)) {
                        ops.push(new EliminationOp(targetR, targetC, val, this.name));
                        changed = true;
                    }
                }
            }
        }

        return changed;
    }
}