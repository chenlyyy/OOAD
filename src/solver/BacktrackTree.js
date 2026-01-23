// src/solver/BacktrackTree.js

export class BacktrackTree {
    constructor(initialGrid) {
        // 根节点：存储题目初始状态
        this.root = {
            grid: initialGrid.map(row => [...row]),
            candidatesSnapshot: {}, // 初始快照
            move: null,             // 填数动作 {x, y, val}
            parent: null,
            failedAttempts: new Set() // 失败数字
        };
        this.current = this.root;
    }

    // 判断是否在同一个格子里切换数字
    isSameBranch(move) {
        return this.current && 
               this.current.move && 
               this.current.move.x === move.x && 
               this.current.move.y === move.y;
    }

    isNodeExhausted(node) {
        // 根节点或没有动作的节点，不是死胡同
        if (!node || !node.move || !node.parent) return false;

        const { x, y } = node.move;
        const key = `${x},${y}`;
        
        // 1. 获取该格子的初始候选数
        const original = node.candidatesSnapshot[key] || [];
        if (original.length === 0) return false;

        // 2. 获取父节点中记录的该格子的失败历史
        const prefix = `${x},${y}:`;
        const failed = Array.from(node.parent.failedAttempts)
            .filter(k => k.startsWith(prefix))
            .map(k => parseInt(k.split(':')[1]));

        // 3. 只有当原本的候选数全部出现在失败列表里，才是死路
        return original.every(num => failed.includes(num));
    }

    makeMove(grid, move, snapshot) {
        if (!move || move.val === 0) return; 

        // 检查是否在同一格连续尝试
        if (this.current.move && this.current.move.x === move.x && this.current.move.y === move.y) {
            this.current.move.val = move.val; // 更新数值
            return; // 锁定初始快照
        }

        // 创建新节点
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

        // 记录失败记录
        const m = nodeToUndo.move;
        parentNode.failedAttempts.add(`${m.x},${m.y}:${m.val}`);

        // 移动指针回退
        this.current = parentNode;

        return {
            grid: nodeToUndo.grid, // 恢复到填这格之前的盘面
            snapshot: nodeToUndo.candidatesSnapshot, // 恢复到填这格之前的候选数
            move: nodeToUndo.move
        };
    }

    //获取某坐标下的失败数字列表
    getFailedNumbers(x, y) {
        if (!this.current) return [];
        const prefix = `${x},${y}:`;
        return Array.from(this.current.failedAttempts)
            .filter(key => key.startsWith(prefix))
            .map(key => parseInt(key.split(':')[1]));
    }
}