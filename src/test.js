// test.js

console.log("=== 数独求解器测试开始 ===");

import { SolverTester } from './solver/SolverTester.js';


const puzzleCode = "020943715904000600750000040500480000200000453400352000042000081005004260090208504";

function parsePuzzle(code) {
    const grid = [];
    for (let r = 0; r < 9; r++) {
        const row = [];
        for (let c = 0; c < 9; c++) {
            const ch = code[r * 9 + c];
            const val = ch === '0' ? 0 : parseInt(ch, 10);
            row.push(val);
        }
        grid.push(row);
    }
    return grid;
}

const puzzle = parsePuzzle(puzzleCode);

const tester = new SolverTester();
const report = tester.runTest(puzzle);

console.log("\n=== 测试报告摘要 ===");
console.log(`结果: ${report.status}`);
console.log(`总轮次: ${report.totalRounds}`);
console.log(`总消除操作: ${report.totalOps}`);