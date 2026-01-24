import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';

/**
 * 显性数组法抽象基类 (Naked Group Solver)
 * 用于处理 Naked Pair (数对), Naked Triple (三链数) 等通用逻辑
 * 核心原理：在同一个单元中，如果 N 个格子只包含 N 个相同的候选数，
 * 那么这 N 个候选数可以从该单元的其他格子中移除。
 */
export class NakedGroupSolver extends BaseSolver {
    /**
     * @param {number} size - 数组大小 (2=Pair, 3=Triple, 4=Quad)
     * @param {string} name - 策略名称
     */
    constructor(size, name) {
        super(name);
        this.size = size;
    }

    solveCore(grid) {
        const operations = [];

        // 遍历所有的单元：行、列、宫
        // 1. 遍历 9 行
        for (let r = 0; r < 9; r++) {
            const cells = [];
            for (let c = 0; c < 9; c++) cells.push({ r, c });
            this.processUnit(grid, cells, operations);
        }

        // 2. 遍历 9 列
        for (let c = 0; c < 9; c++) {
            const cells = [];
            for (let r = 0; r < 9; r++) cells.push({ r, c });
            this.processUnit(grid, cells, operations);
        }

        // 3. 遍历 9 宫
        for (let br = 0; br < 3; br++) {
            for (let bc = 0; bc < 3; bc++) {
                const cells = [];
                for (let i = 0; i < 3; i++) {
                    for (let j = 0; j < 3; j++) {
                        cells.push({ r: br * 3 + i, c: bc * 3 + j });
                    }
                }
                this.processUnit(grid, cells, operations);
            }
        }

        return operations;
    }

    /**
     * 处理单个单元 (Unit)
     * @param {import('../SudokuCandidateGrid.js').CandidateGrid} grid 
     * @param {Array<{r:number, c:number}>} unitCells - 该单元包含的9个格子坐标
     * @param {EliminationOp[]} ops - 收集操作结果
     */
    processUnit(grid, unitCells, ops) {
        // 1. 筛选出候选数数量 <= size 且 > 1 的潜在格子
        // (如果只有1个候选数是唯余，不由本策略处理)
        const candidatesMap = [];
        
        for (const cell of unitCells) {
            const cands = grid.getCandidates(cell.r, cell.c);
            if (cands.length > 1 && cands.length <= this.size) {
                candidatesMap.push({ cell, cands });
            }
        }

        // 如果潜在格子数量都不够 N 个，直接返回
        if (candidatesMap.length < this.size) return;

        // 2. 寻找组合 
        // 从 candidatesMap 中取出 size 个格子
        // 检查它们的候选数并集大小是否等于 size
        
        // 目前仅实现 Naked Pair 的专用逻辑
        if (this.size === 2) {
            this.findPairs(grid, candidatesMap, unitCells, ops);
        } else {
            // 实现 Triple / Quad 的通用逻辑，有时间再补充吧
            // this.findGeneralTuple(...)
        }
    }

    /**
     * 专门针对数对的快速实现
     */
    findPairs(grid, potentialCells, allUnitCells, ops) {
        // 双重循环比较
        for (let i = 0; i < potentialCells.length; i++) {
            for (let j = i + 1; j < potentialCells.length; j++) {
                const a = potentialCells[i];
                const b = potentialCells[j];

                // 两个格子的候选数必须完全一致，且长度必须为 2
                // (因为前面筛选过 length <= size，这里还要确保具体是 2)
                if (a.cands.length !== 2 || b.cands.length !== 2) continue;

                // 比较两个数组是否相同
                if (this.arraysEqual(a.cands, b.cands)) {
                    // === 发现数对 ===
                    // 候选数集合
                    const lockedValues = a.cands; 

                    // 从该单元的 *其他* 格子中删除这两个数
                    for (const cell of allUnitCells) {
                        // 跳过构成数对的那两格
                        if ((cell.r === a.cell.r && cell.c === a.cell.c) ||
                            (cell.r === b.cell.r && cell.c === b.cell.c)) {
                            continue;
                        }

                        // 执行删除
                        for (const val of lockedValues) {
                            if (grid.removeCandidate(cell.r, cell.c, val)) {
                                ops.push(new EliminationOp(cell.r, cell.c, val, this.name));
                            }
                        }
                    }
                }
            }
        }
    }

    arraysEqual(a, b) {
        if (a.length !== b.length) return false;
        return a.every(val => b.includes(val));
    }
}