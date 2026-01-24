// src/solver/BacktrackTree.js

export class BacktrackTree {
    constructor(initialGrid) {
           this.root = {
            grid: initialGrid.map(row => [...row]),
            candidatesSnapshot: {}, 
            move: null,           
            parent: null,
            failedAttempts: new Set()
        };
        this.current = this.root;
        this.redoNodes = [];
    }

    isSameBranch(move) {
        return this.current && 
               this.current.move && 
               this.current.move.x === move.x && 
               this.current.move.y === move.y;
    }

    isNodeExhausted(node) {
        if (!node || !node.move || !node.parent) return false;

        const { x, y } = node.move;
        const key = `${x},${y}`;

        const original = node.candidatesSnapshot[key] || [];
        if (original.length === 0) return false;

        const prefix = `${x},${y}:`;
        const failed = Array.from(node.parent.failedAttempts)
            .filter(k => k.startsWith(prefix))
            .map(k => parseInt(k.split(':')[1]));

        return original.every(num => failed.includes(num));
    }

    redoMove() {
        if (this.redoNodes.length > 0) {
            // 从重做栈中取出最近的一个节点指针
            const nextNode = this.redoNodes.pop(); 
            this.current = nextNode; // 指针重新向下移动
        }
    }

    makeMove(grid, move, snapshot) {
        if (!move || move.val === 0) return; 

        if (this.current.move && this.current.move.x === move.x && this.current.move.y === move.y) {
            this.current.move.val = move.val;
            return; 
        }

        const snapshotCopy = JSON.parse(JSON.stringify(snapshot));
        const newNode = {
            grid: grid.map(row => [...row]),
            candidatesSnapshot: snapshotCopy,
            move: { ...move },
            parent: this.current,
            failedAttempts: new Set()
        };
        this.current = newNode;
    }

    backtrack() {
        if (!this.current || !this.current.parent) return null;

        const nodeToUndo = this.current;
        const parentNode = nodeToUndo.parent;

        const m = nodeToUndo.move;
        parentNode.failedAttempts.add(`${m.x},${m.y}:${m.val}`);

        this.current = parentNode;

        return {
            grid: nodeToUndo.grid, 
            snapshot: nodeToUndo.candidatesSnapshot,
            move: nodeToUndo.move
        };
    }

    getFailedNumbers(x, y) {
        if (!this.current) return [];
        const prefix = `${x},${y}:`;
        return Array.from(this.current.failedAttempts)
            .filter(key => key.startsWith(prefix))
            .map(key => parseInt(key.split(':')[1]));
    }
}