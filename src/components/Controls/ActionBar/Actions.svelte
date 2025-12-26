<!-- src/components/Controls/ActionBar/Actions.svelte -->
<script>
import { candidates } from '@sudoku/stores/candidates';
import { userGrid } from '@sudoku/stores/grid';
import { cursor } from '@sudoku/stores/cursor';
import { hints } from '@sudoku/stores/hints';
import { notes } from '@sudoku/stores/notes';
import { settings } from '@sudoku/stores/settings';
import { keyboardDisabled } from '@sudoku/stores/keyboard';
import { gamePaused } from '@sudoku/stores/game';

$: hintsAvailable = $hints > 0;

function handleHint() {
  if (hintsAvailable && $cursor.x !== null && $cursor.y !== null) {
    const x = $cursor.x;
    const y = $cursor.y;
    
    // 初始化已使用数字集合
    const usedNumbers = new Set();

    // 1. 检查当前行已使用数字
    for (let col = 0; col < 9; col++) {
      const val = $userGrid[y][col];
      if (val !== 0) usedNumbers.add(val);
    }

    // 2. 检查当前列已使用数字
    for (let row = 0; row < 9; row++) {
      const val = $userGrid[row][x];
      if (val !== 0) usedNumbers.add(val);
    }

    // 3. 检查3x3小格子已使用数字
    const boxStartX = Math.floor(x / 3) * 3;
    const boxStartY = Math.floor(y / 3) * 3;
    for (let row = boxStartY; row < boxStartY + 3; row++) {
      for (let col = boxStartX; col < boxStartX + 3; col++) {
        const val = $userGrid[row][col];
        if (val !== 0) usedNumbers.add(val);
      }
    }

    // 计算可能的数字（1-9中未被使用的）
    const possibleNumbers = [];
    for (let num = 1; num <= 9; num++) {
      if (!usedNumbers.has(num)) {
        possibleNumbers.push(num);
      }
    }

    // 清除当前格子之前的候选数，添加新候选数
    candidates.clear($cursor);
    possibleNumbers.forEach(num => {
      candidates.add($cursor, num);
    });

    // 消耗一个提示次数
    hints.useHint();
  }
}
</script>

<div class="action-buttons space-x-3">

<button class="btn btn-round" disabled={$gamePaused} title="Undo">
<svg class="icon-outline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
</svg>
</button>

<button class="btn btn-round" disabled={$gamePaused} title="Redo">
<svg class="icon-outline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 10h-10a8 8 90 00-8 8v2M21 10l-6 6m6-6l-6-6" />
</svg>
</button>

<button class="btn btn-round btn-badge" disabled={$keyboardDisabled || !hintsAvailable || $userGrid[$cursor.y][$cursor.x] !== 0} on:click={handleHint} title="Hints ({$hints})">
<svg class="icon-outline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
</svg>

{#if $settings.hintsLimited}
<span class="badge" class:badge-primary={hintsAvailable}>{$hints}</span>
{/if}
</button>

<button class="btn btn-round btn-badge" on:click={notes.toggle} title="Notes ({$notes ? 'ON' : 'OFF'})">
<svg class="icon-outline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
</svg>

<span class="badge tracking-tighter" class:badge-primary={$notes}>{$notes ? 'ON' : 'OFF'}</span>
</button>

</div>

<style>
.action-buttons {
@apply flex flex-wrap justify-evenly self-end;
}

.btn-badge {
@apply relative;
}

.badge {
min-height: 20px;
min-width:  20px;
@apply p-1 rounded-full leading-none text-center text-xs text-white bg-gray-600 inline-block absolute top-0 left-0;
}

.badge-primary {
@apply bg-primary;
}
</style>