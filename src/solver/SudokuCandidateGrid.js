export class CandidateGrid {
    /**
     * @param {Array<Array<Set<number>>>} matrix 
     */
    constructor(matrix) {
        this.matrix = matrix;
        this.stepped = false;
    }

    /**
     * @param {number[][][]} rawData
     * @returns {CandidateGrid}
     */
    static fromRawData(rawData) {
    const matrix = rawData.map(row => 
        row.map(cell => {
            if (Array.isArray(cell)) {
                return new Set(cell);
            }

            if (cell !== 0) {
                return new Set([cell]);
            }

            return new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        })
    );
    return new CandidateGrid(matrix);
}

    clone() {
        const newMatrix = this.matrix.map(row => 
            row.map(set => new Set(set))
        );
        return new CandidateGrid(newMatrix);
    }

    /**
     * @param {number} row 
     * @param {number} col 
     * @param {number} value 
     * @returns {boolean} 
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
     * @param {number} row 
     * @param {number} col 
     * @returns {number[]}
     */
    getCandidates(row, col) {
        return Array.from(this.matrix[row][col]);
    }

    /**
     * @param {number} row 
     * @param {number} col 
     * @returns {Set<number>}
     */
    getCandidatesSet(row, col) {
        return this.matrix[row][col];
    }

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