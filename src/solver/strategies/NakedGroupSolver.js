import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';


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


        for (let r = 0; r < 9; r++) {
            const cells = [];
            for (let c = 0; c < 9; c++) cells.push({ r, c });
            this.processUnit(grid, cells, operations);
        }


        for (let c = 0; c < 9; c++) {
            const cells = [];
            for (let r = 0; r < 9; r++) cells.push({ r, c });
            this.processUnit(grid, cells, operations);
        }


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
     * @param {import('../SudokuCandidateGrid.js').CandidateGrid} grid 
     * @param {Array<{r:number, c:number}>} unitCells 
     * @param {EliminationOp[]} ops
     */
    processUnit(grid, unitCells, ops) {

        const candidatesMap = [];
        
        for (const cell of unitCells) {
            const cands = grid.getCandidates(cell.r, cell.c);
            if (cands.length > 1 && cands.length <= this.size) {
                candidatesMap.push({ cell, cands });
            }
        }


        if (candidatesMap.length < this.size) return;


        if (this.size === 2) {
            this.findPairs(grid, candidatesMap, unitCells, ops);
        } else {
            this.findGeneralTuples(grid, candidatesMap, unitCells, ops);
        }
    }


    findPairs(grid, potentialCells, allUnitCells, ops) {

        for (let i = 0; i < potentialCells.length; i++) {
            for (let j = i + 1; j < potentialCells.length; j++) {
                const a = potentialCells[i];
                const b = potentialCells[j];

                if (a.cands.length !== 2 || b.cands.length !== 2) continue;


                if (this.arraysEqual(a.cands, b.cands)) {

                    const lockedValues = a.cands; 

                    for (const cell of allUnitCells) {

                        if ((cell.r === a.cell.r && cell.c === a.cell.c) ||
                            (cell.r === b.cell.r && cell.c === b.cell.c)) {
                            continue;
                        }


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


    findGeneralTuples(grid, potentialCells, allUnitCells, ops) {

        const comboSize = this.size;
        if (potentialCells.length < comboSize) return;

        const combos = [];

        const dfs = (start, path) => {
            if (path.length === comboSize) {
                combos.push([...path]);
                return;
            }
            for (let i = start; i < potentialCells.length; i++) {
                path.push(potentialCells[i]);
                dfs(i + 1, path);
                path.pop();
            }
        };

        dfs(0, []);


        for (const combo of combos) {
            const union = new Set();
            for (const item of combo) {
                item.cands.forEach(v => union.add(v));
            }


            if (union.size !== comboSize) continue;

            const unionValues = Array.from(union);
            const lockedCells = new Set(combo.map(({ cell }) => `${cell.r},${cell.c}`));


            for (const cell of allUnitCells) {

                if (lockedCells.has(`${cell.r},${cell.c}`)) continue;


                for (const val of unionValues) {
                    if (grid.removeCandidate(cell.r, cell.c, val)) {
                        ops.push(new EliminationOp(cell.r, cell.c, val, this.name));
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