import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';

/**
 * X-Wing 策略
 * 难度：Hard
 * 原理：当某个候选数在两行中只出现在相同的两列时（或者反过来），
 * 可以从这两列的其他行中删除该候选数。
 */
export class XWingSolver extends BaseSolver {
    constructor() {
        super("X-Wing");
    }

    solveCore(grid) {
        const ops = [];
        
        // 针对每个数字 1-9 进行检查
        for (let digit = 1; digit <= 9; digit++) {
            this.checkRows(grid, digit, ops);
            //  checkCols(grid, digit, ops)
        }

        return ops;
    }

    /**
     * 检查行方向的 X-Wing (Row X-Wing)
     * 结论：在列中进行消除
     */
    checkRows(grid, digit, ops) {
        // 1. 收集所有行关于该数字的信息
        // potentialRows[rowIndex] = [col1, col2] (该数字只在这两列出现)
        const potentialRows = [];

        for (let r = 0; r < 9; r++) {
            const colsWithDigit = [];
            for (let c = 0; c < 9; c++) {
                if (grid.getCandidatesSet(r, c).has(digit)) {
                    colsWithDigit.push(c);
                }
            }
            // X-Wing 的基础条件：该行只有 2 个格子有这个候选数
            if (colsWithDigit.length === 2) {
                potentialRows.push({ r, cols: colsWithDigit });
            }
        }

        // 2. 寻找匹配的行对
        if (potentialRows.length < 2) return;

        for (let i = 0; i < potentialRows.length; i++) {
            for (let j = i + 1; j < potentialRows.length; j++) {
                const rowA = potentialRows[i];
                const rowB = potentialRows[j];

                // 检查这两行是否锁定了相同的两列
                if (rowA.cols[0] === rowB.cols[0] && rowA.cols[1] === rowB.cols[1]) {
                    // === 发现 X-Wing ===
                    // 锁定的两列
                    const c1 = rowA.cols[0];
                    const c2 = rowA.cols[1];
                    const rowsInvolved = [rowA.r, rowB.r];

                    // 3. 执行消除：在这两列 (c1, c2) 中，除去这两行 (rA, rB) 之外的格子，删除 digit
                    this.eliminateInCols(grid, [c1, c2], rowsInvolved, digit, ops);
                }
            }
        }
    }

    eliminateInCols(grid, cols, rowsToSkip, digit, ops) {
        for (const c of cols) {
            for (let r = 0; r < 9; r++) {
                // 跳过构成 X-Wing 的那两行
                if (rowsToSkip.includes(r)) continue;

                // 尝试删除
                if (grid.removeCandidate(r, c, digit)) {
                    ops.push(new EliminationOp(r, c, digit, this.name));
                }
            }
        }
    }
}