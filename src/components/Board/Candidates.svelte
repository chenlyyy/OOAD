<script>
	import { CANDIDATE_COORDS } from '@sudoku/constants';

	export let candidates = [];
	export let failedNumbers = []; // 接收来自 Cell 的失败列表
</script>

<div class="candidate-grid"> {#each Array(9) as _, i}
		{@const num = i + 1}
		{#if candidates.includes(num)}
			<span 
				class="candidate col-start-{CANDIDATE_COORDS[i][0]} row-start-{CANDIDATE_COORDS[i][1]}"
				class:hidden={!candidates.includes(num)}
            	class:is-failed={failedNumbers.includes(num)}
			>
				{num}
			</span>
		{/if}
	{/each}
</div>

<style>
	.candidate-grid {
		@apply grid h-full w-full;
		padding: 0.125rem;
		/* 定义 3x3 的小格子布局 */
		grid-template-columns: repeat(3, 1fr);
		grid-template-rows: repeat(3, 1fr);
	}

	.candidate {
		@apply h-full w-full row-end-auto col-end-auto leading-full;

	}

	/* 失败（置灰）样式 */
	.is-failed {
		@apply line-through;
		color: #666 !important; /* 强制使用浅灰色 */
		opacity: 0.5;
	}
</style>