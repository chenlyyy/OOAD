import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';


export class HiddenGroupSolver extends BaseSolver {
    /**
     * @param {number} size - Group size (2=Pair, 3=Triple, 4=Quad)
     * @param {string} name - Strategy name
     */
    constructor(size, name) {
        super(name);
        this.size = size;
    }

    solveCore(grid) {
        const operations = [];

        // Process all rows
        for (let r = 0; r < 9; r++) {
            const cells = [];
            for (let c = 0; c < 9; c++) cells.push({ r, c });
            this.processUnit(grid, cells, operations);
        }

        // Process all columns
        for (let c = 0; c < 9; c++) {
            const cells = [];
            for (let r = 0; r < 9; r++) cells.push({ r, c });
            this.processUnit(grid, cells, operations);
        }

        // Process all boxes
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
        // Build a map of which cells contain each candidate value
        const candidateLocations = new Map(); // value -> array of cells
        
        for (const cell of unitCells) {
            const cands = grid.getCandidates(cell.r, cell.c);
            if (cands.length === 0) continue; // Skip solved cells
            
            for (const val of cands) {
                if (!candidateLocations.has(val)) {
                    candidateLocations.set(val, []);
                }
                candidateLocations.get(val).push(cell);
            }
        }

        // Find candidates that appear in exactly N cells (where N = this.size)
        const restrictedCandidates = [];
        for (const [val, cells] of candidateLocations.entries()) {
            if (cells.length > 1 && cells.length <= this.size) {
                restrictedCandidates.push({ val, cells });
            }
        }

        if (restrictedCandidates.length < this.size) return;

        // Try all combinations of N restricted candidates
        this.findHiddenGroups(grid, restrictedCandidates, ops);
    }

    /**
     * Find hidden groups by checking combinations of restricted candidates
     * @param {import('../SudokuCandidateGrid.js').CandidateGrid} grid 
     * @param {Array<{val:number, cells:Array<{r:number, c:number}>}>} restrictedCandidates 
     * @param {EliminationOp[]} ops
     */
    findHiddenGroups(grid, restrictedCandidates, ops) {
        const comboSize = this.size;
        if (restrictedCandidates.length < comboSize) return;

        // Generate all combinations of size N
        const combos = [];
        const dfs = (start, path) => {
            if (path.length === comboSize) {
                combos.push([...path]);
                return;
            }
            for (let i = start; i < restrictedCandidates.length; i++) {
                path.push(restrictedCandidates[i]);
                dfs(i + 1, path);
                path.pop();
            }
        };
        dfs(0, []);

        // Check each combination
        for (const combo of combos) {
            // Collect all cells that contain any of these candidates
            const cellSet = new Set();
            for (const item of combo) {
                for (const cell of item.cells) {
                    cellSet.add(`${cell.r},${cell.c}`);
                }
            }

            // If these N candidates appear in exactly N cells, we have a hidden group
            if (cellSet.size !== comboSize) continue;

            // Extract the values in this hidden group
            const hiddenValues = new Set(combo.map(item => item.val));
            
            // Convert cell strings back to coordinates
            const affectedCells = Array.from(cellSet).map(str => {
                const [r, c] = str.split(',').map(Number);
                return { r, c };
            });

            // Eliminate all OTHER candidates from these cells
            for (const cell of affectedCells) {
                const currentCands = grid.getCandidates(cell.r, cell.c);
                
                for (const val of currentCands) {
                    // If this candidate is NOT part of the hidden group, remove it
                    if (!hiddenValues.has(val)) {
                        if (grid.removeCandidate(cell.r, cell.c, val)) {
                            ops.push(new EliminationOp(cell.r, cell.c, val, this.name));
                        }
                    }
                }
            }
        }
    }
}
