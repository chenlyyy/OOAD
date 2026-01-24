<script>
import { difficulty as difficultyStore } from '@sudoku/stores/difficulty';
import { startNew, startCustom } from '@sudoku/game';
import { encodeSudoku, validateSencode } from '@sudoku/sencode'; import { DIFFICULTIES, SUDOKU_SIZE } from '@sudoku/constants';

export let data = {};
export let hideModal;

let difficulty = $difficultyStore;
let inputValue = data.sencode || ''; 

function parseSudokuUrl(url) {
  try {
    const urlObj = new URL(url);
    const bd = urlObj.searchParams.get('bd');
    
    if (bd && /^\d{81}$/.test(bd)) {
      const grid = [];
      for (let i = 0; i < SUDOKU_SIZE; i++) {
        const row = bd.slice(i * SUDOKU_SIZE, (i + 1) * SUDOKU_SIZE).split('').map(Number);
        grid.push(row);
      }
      return grid;
    }
  } catch (e) {
    return null;
  }
  return null;
}

$: parsedGrid = parseSudokuUrl(inputValue);
$: isValidUrl = !!parsedGrid; 
$: trimmedInput = inputValue.trim();
$: hasInput = trimmedInput.length > 0;
$: buttonDisabled = hasInput 
  ? !(isValidUrl || validateSencode(trimmedInput)) 
  : !DIFFICULTIES.hasOwnProperty(difficulty);

function handleStart() {
  if (isValidUrl && parsedGrid) {
    const sencode = encodeSudoku(parsedGrid);
    startCustom(sencode);
  } else if (validateSencode(trimmedInput)) {
    startCustom(trimmedInput);
  } else {
    startNew(difficulty);
  }
  hideModal();
}
</script>

<h1 class="text-3xl font-semibold mb-6 leading-none">Welcome!</h1>

{#if data.sencode}
<div class="p-3 text-lg rounded bg-primary bg-opacity-25 border-l-8 border-primary border-opacity-75 mb-4">
Someone shared a Sudoku puzzle with you!<br>Just click start if you want to play it
</div>
{/if}

<label for="input-value" class="text-lg mb-3">To start a game, choose a difficulty:</label>

<div class="inline-block relative mb-6">
<select id="difficulty" class="btn btn-small w-full appearance-none leading-normal" bind:value={difficulty} disabled={hasInput}>
{#each Object.entries(DIFFICULTIES) as [difficultyValue, difficultyLabel]}
<option value={difficultyValue}>{difficultyLabel}</option>
{/each}
</select>

<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
<svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
<path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
</svg>
</div>
</div>

<label for="input-value" class="text-lg mb-3">Or enter a Sudoku code or URL (e.g. Sudoku Wiki link):</label>

<input 
  id="input-value" 
  class="input font-mono mb-5" 
  bind:value={inputValue} 
  type="text" 
  placeholder=""
>

<div class="flex justify-end">
<button class="btn btn-small btn-primary" disabled={buttonDisabled} on:click={handleStart}>Start</button>
</div>