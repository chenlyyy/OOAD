import { BaseSolver } from '../BaseSolver.js';
import { EliminationOp } from '../types.js';

export class IntersectionSolver extends BaseSolver {
	constructor() {
		super('Intersection Removal');
	}

	solveCore(grid) {
		const ops = [];
		this.pointing(grid, ops);
		this.claiming(grid, ops);
		return ops;
	}

	pointing(grid, ops) {
		for (let br = 0; br < 3; br++) {
			for (let bc = 0; bc < 3; bc++) {
				for (let val = 1; val <= 9; val++) {
					const cells = [];
					for (let i = 0; i < 3; i++) {
						for (let j = 0; j < 3; j++) {
							const r = br * 3 + i;
							const c = bc * 3 + j;
							if (grid.getCandidatesSet(r, c).has(val)) cells.push({ r, c });
						}
					}
					if (cells.length === 0) continue;
					const sameRow = cells.every(x => x.r === cells[0].r);
					const sameCol = cells.every(x => x.c === cells[0].c);
					if (sameRow) {
						const row = cells[0].r;
						const cStart = bc * 3;
						const cEnd = cStart + 3;
						for (let c = 0; c < 9; c++) {
							if (c >= cStart && c < cEnd) continue;
							if (grid.removeCandidate(row, c, val)) {
								ops.push(new EliminationOp(row, c, val, this.name));
							}
						}
					}
					if (sameCol) {
						const col = cells[0].c;
						const rStart = br * 3;
						const rEnd = rStart + 3;
						for (let r = 0; r < 9; r++) {
							if (r >= rStart && r < rEnd) continue;
							if (grid.removeCandidate(r, col, val)) {
								ops.push(new EliminationOp(r, col, val, this.name));
							}
						}
					}
				}
			}
		}
	}

	claiming(grid, ops) {
		for (let r = 0; r < 9; r++) {
			for (let val = 1; val <= 9; val++) {
				const cols = [];
				for (let c = 0; c < 9; c++) {
					if (grid.getCandidatesSet(r, c).has(val)) cols.push(c);
				}
				if (cols.length === 0) continue;
				const boxIdx = Math.floor(cols[0] / 3);
				if (cols.every(c => Math.floor(c / 3) === boxIdx)) {
					const bc = boxIdx;
					const br = Math.floor(r / 3);
					const cStart = bc * 3;
					const rStart = br * 3;
					for (let i = 0; i < 3; i++) {
						for (let j = 0; j < 3; j++) {
							const rr = rStart + i;
							const cc = cStart + j;
							if (rr === r) continue;
							if (grid.removeCandidate(rr, cc, val)) {
								ops.push(new EliminationOp(rr, cc, val, this.name));
							}
						}
					}
				}
			}
		}

		for (let c = 0; c < 9; c++) {
			for (let val = 1; val <= 9; val++) {
				const rows = [];
				for (let r = 0; r < 9; r++) {
					if (grid.getCandidatesSet(r, c).has(val)) rows.push(r);
				}
				if (rows.length === 0) continue;
				const boxIdx = Math.floor(rows[0] / 3);
				if (rows.every(r => Math.floor(r / 3) === boxIdx)) {
					const br = boxIdx;
					const bc = Math.floor(c / 3);
					const rStart = br * 3;
					const cStart = bc * 3;
					for (let i = 0; i < 3; i++) {
						for (let j = 0; j < 3; j++) {
							const rr = rStart + i;
							const cc = cStart + j;
							if (cc === c) continue;
							if (grid.removeCandidate(rr, cc, val)) {
								ops.push(new EliminationOp(rr, cc, val, this.name));
							}
						}
					}
				}
			}
		}
	}
}

