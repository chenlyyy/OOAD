
export class BaseSolver {
    /**
     * @param {string} name - 策略名称 (e.g., "Naked Pair")
     */
    constructor(name) {
        this.name = name;
    }

    solve(grid) {
        const ops = this.solveCore(grid);

        return Array.isArray(ops) ? ops : [];
    }


    solveCore(grid) {
        throw new Error(`Solver [${this.name}] must implement solveCore() method.`);
    }
}