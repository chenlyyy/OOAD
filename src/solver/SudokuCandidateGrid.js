/**
 * src/solver/SudokuCandidateGrid.js
 * 领域模型：封装 9x9 数独盘面的状态与行为
 * 内部使用 Set 矩阵存储，提供 O(1) 的候选数增删效率
 */
export class CandidateGrid {
    /**
     * @param {Array<Array<Set<number>>>} matrix - 9x9 的 Set 矩阵
     */
    constructor(matrix) {
        this.matrix = matrix;
        this.stepped = false;
    }

    /**
     * 静态工厂：从原始数据（如 API 或 Store 数据）构建 Grid 对象
     * @param {number[][][]} rawData - 9x9xN 的三维数组，表示每个格子的候选数列表
     * @returns {CandidateGrid}
     */
    static fromRawData(rawData) {
    const matrix = rawData.map(row => 
        row.map(cell => {
            // 1. 如果 cell 已经是数组（代表候选数列表），直接转化为 Set
            if (Array.isArray(cell)) {
                return new Set(cell);
            }

            // 2. 如果 cell 是确定的数字（1-9），该格候选数只有一个，即它本身
            if (cell !== 0) {
                return new Set([cell]);
            }

            // 3. 如果 cell 是 0（代表空格），则初始化该格拥有 1-9 所有可能的候选数
            // 这是 Solver 运行逻辑的基础起点
            return new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        })
    );
    return new CandidateGrid(matrix);
}

    /**
     * 深拷贝当前盘面
     * 用于在流水线开始时创建副本，确保不产生副作用污染原始输入
     * @returns {CandidateGrid}
     */
    clone() {
        // Set 是引用类型，必须遍历重新实例化
        const newMatrix = this.matrix.map(row => 
            row.map(set => new Set(set))
        );
        return new CandidateGrid(newMatrix);
    }

    /**
     * 原子操作：尝试移除候选数
     * @param {number} row 
     * @param {number} col 
     * @param {number} value 
     * @returns {boolean} - 如果确实移除了数字返回 true，如果该数本就不存在返回 false
     */
    removeCandidate(row, col, value) {
        const candidates = this.matrix[row][col];
        if (candidates.has(value)) {
            candidates.delete(value);
            if (candidates.size === 1) {
                this.stepped = true;
            }
            return true;
        }
        return false;
    }

    /**
     * 获取某格的候选数（以数组形式返回副本）
     * @param {number} row 
     * @param {number} col 
     * @returns {number[]}
     */
    getCandidates(row, col) {
        return Array.from(this.matrix[row][col]);
    }

    /**
     * 获取某格的候选数集合引用（仅供只读检查使用，高性能）
     * @param {number} row 
     * @param {number} col 
     * @returns {Set<number>}
     */
    getCandidatesSet(row, col) {
        return this.matrix[row][col];
    }

    /**
     * 判断当前盘面是否已解决
     * 定义：所有格子的候选数数量都恰好为 1
     * @returns {boolean}
     */
    isSolved() {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (this.matrix[r][c].size !== 1) {
                    return false;
                }
            }
        }
        return true;
    }
    isStepped() {
        return this.stepped;
    }
    resetStepped() {
        this.stepped = false;
    }
}