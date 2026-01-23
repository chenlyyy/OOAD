export class BacktrackNode {
    constructor(grid, parent = null, move = null) {
        // 1. 记录当前盘面快照 (深拷贝)
        this.grid = grid.map(row => [...row]); 
        
        // 2. 树结构引用
        this.parent = parent;
        this.children = []; // 存储从该状态出发产生的不同分支
        
        // 3. 记录产生该节点的动作：{x, y, value}
        this.move = move; 

        // 4. 状态标记：记录在这个位置已经尝试过且失败的数字
        this.failedAttempts = new Set(); 
    }

    // 添加子分支
    addChild(grid, move) {
        const child = new BacktrackNode(grid, this, move);
        this.children.push(child);
        return child;
    }
}