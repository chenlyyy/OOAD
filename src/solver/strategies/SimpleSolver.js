import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';


export class SimpleSolver extends BaseSolver {
    constructor() {
        super("Naked Single (唯余法)");
    }


    solveCore(grid) {
        const operations = [];
        let madeChanges = false;
        do {
            madeChanges = false;
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    const candidates = grid.getCandidatesSet(r, c);
                    if (candidates.size === 1) {
                        const val = candidates.values().next().value;                         
                        if (this.eliminateFromPeers(grid, r, c, val, operations)) {
                            madeChanges = true;
                        }
                    }
                }
            }
        } while (madeChanges);

        return operations;
    }

    eliminateFromPeers(grid, r, c, val, ops) {
        let changed = false;

        for (let k = 0; k < 9; k++) {
            if (k !== c) { 
                if (grid.removeCandidate(r, k, val)) {
                    ops.push(new EliminationOp(r, k, val, this.name));
                    changed = true;
                }
            }
        }

        for (let k = 0; k < 9; k++) {
            if (k !== r) {
                if (grid.removeCandidate(k, c, val)) {
                    ops.push(new EliminationOp(k, c, val, this.name));
                    changed = true;
                }
            }
        }
        const startR = Math.floor(r / 3) * 3;
        const startC = Math.floor(c / 3) * 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const targetR = startR + i;
                const targetC = startC + j;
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