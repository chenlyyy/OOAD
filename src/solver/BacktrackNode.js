export class BacktrackNode {
    constructor(grid, parent = null, move = null) {
        this.grid = grid.map(row => [...row]); 
        this.parent = parent;
        this.children = [];        
        this.move = move; 
        this.failedAttempts = new Set(); 
    }

    addChild(grid, move) {
        const child = new BacktrackNode(grid, this, move);
        this.children.push(child);
        return child;
    }
}