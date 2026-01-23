<script>
	import Candidates from './Candidates.svelte';
	import { fade } from 'svelte/transition';
	import { SUDOKU_SIZE } from '@sudoku/constants';
	import { cursor } from '@sudoku/stores/cursor';
	// 引入高亮 store
	import { backtrackHighlight } from '@sudoku/stores/grid';
	
	export let x; // 接收 grid 传来的 0-indexed 坐标
	export let y;

	export let value;
	export let cellX; // 1-indexed 坐标，用于 Tailwind 布局
	export let cellY;
	export let candidates;

	export let disabled;
	export let conflictingNumber;
	export let userNumber;
	export let selected;
	export let sameArea;
	export let sameNumber;

	export let failedNumbers = [];

	// 判断当前格是否为回溯的目标停靠点
	$: isBacktrackTarget = $backtrackHighlight && $backtrackHighlight.x === x && $backtrackHighlight.y === y;

	const borderRight = (cellX !== SUDOKU_SIZE && cellX % 3 !== 0);
	const borderRightBold = (cellX !== SUDOKU_SIZE && cellX % 3 === 0);
	const borderBottom = (cellY !== SUDOKU_SIZE && cellY % 3 !== 0);
	const borderBottomBold = (cellY !== SUDOKU_SIZE && cellY % 3 === 0);
	
</script>

<div class="cell row-start-{cellY} col-start-{cellX}"
     class:border-r={borderRight}
     class:border-r-4={borderRightBold}
     class:border-b={borderBottom}
     class:border-b-4={borderBottomBold}>

	{#if !disabled}
		<div class="cell-inner"
		     class:user-number={userNumber}
		     class:selected={selected}
		     class:same-area={sameArea}
		     class:same-number={sameNumber}
		     class:conflicting-number={conflictingNumber}
		     class:backtrack-flash={isBacktrackTarget}> <button class="cell-btn" on:click={cursor.set(cellX - 1, cellY - 1)}>
				{#if value !== 0}
					<span class="cell-text">{value}</span>
				{:else if candidates && candidates.length > 0}
					<Candidates {candidates} {failedNumbers} />
				{/if}
			</button>

		</div>
	{/if}

</div>

<style>
	.cell {
		@apply h-full w-full row-end-auto col-end-auto;
	}

	.cell-inner {
		@apply relative h-full w-full text-gray-800 transition-colors duration-200;
	}

	.backtrack-flash {
        position: relative;
        z-index: 10;
        animation: flash-animation 1.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
    }

    @keyframes flash-animation {
        0% {
            background-color: #fbbf24 !important; 
            transform: scale(1.1); 
            border-radius: 4px;
        }
        50% {
            background-color: #fbbf24;
            transform: scale(1.05);
        }
        100% {
            background-color: transparent;
            transform: scale(1);
        }
    }
	.cell-btn {
		@apply absolute inset-0 h-full w-full;
	}

	.cell-btn:focus {
		@apply outline-none;
	}

	.cell-text {
		@apply leading-full text-base;
	}

	@media (min-width: 300px) {
		.cell-text {
			@apply text-lg;
		}
	}

	@media (min-width: 350px) {
		.cell-text {
			@apply text-xl;
		}
	}

	@media (min-width: 400px) {
		.cell-text {
			@apply text-2xl;
		}
	}

	@media (min-width: 500px) {
		.cell-text {
			@apply text-3xl;
		}
	}

	@media (min-width: 600px) {
		.cell-text {
			@apply text-4xl;
		}
	}

	.user-number {
		@apply text-primary;
	}

	.selected {
		@apply bg-primary text-white;
	}

	.same-area {
		@apply bg-primary-lighter;
	}

	.same-number {
		@apply bg-primary-light;
	}

	.conflicting-number {
		@apply text-red-600;
	}
</style>