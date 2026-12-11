<script lang="ts">
	import { enhance } from '$app/forms';
	import { BOARD_SIZE, isSunk, isValidShot, shipAt, type BattleshipBoard } from '@jakechen/arcade-core';
	import ShotMark, { type Mark } from './ShotMark.svelte';

	interface Props {
		board: BattleshipBoard;
		caption: string;
		/** "fleet" shows a player's own ships; "target" is the opponent's board, where you fire. */
		kind: 'fleet' | 'target';
		/** When true, each square is a button, so keyboard focus stays put between turns. */
		interactive?: boolean;
		/** When false, the buttons are shown but can't fire (it's the opponent's turn). */
		canFire?: boolean;
	}

	let { board, caption, kind, interactive = false, canFire = false }: Props = $props();

	const columns = 'ABCDEFGHIJ'.split('');
	const indexes = Array.from({ length: BOARD_SIZE }, (_, i) => i);

	interface Square {
		key: string;
		x: number;
		y: number;
		name: string;
		mark: Mark | null;
		ship: boolean;
		label: string;
	}

	const rows = $derived(
		indexes.map((y) =>
			indexes.map((x): Square => {
				const shot = board.shots.find((s) => s.x === x && s.y === y);
				const ship = shipAt(board, x, y);
				const mark: Mark | null = !shot ? null : !shot.hit ? 'miss' : ship && isSunk(board, ship) ? 'sunk' : 'hit';
				const name = `${columns[x]}${y + 1}`;
				const what = mark === 'sunk' ? `sunk ${ship!.name}` : (mark ?? (ship ? ship.name : 'open water'));
				return { key: name, x, y, name, mark, ship: ship !== undefined, label: `${name}, ${what}` };
			})
		)
	);

	// Only one square is in the Tab order; the arrow keys move between squares.
	let focusX = $state(0);
	let focusY = $state(0);
	let firing = $state(false);

	function onkeydown(event: KeyboardEvent) {
		const moves: Record<string, [number, number]> = {
			ArrowLeft: [-1, 0],
			ArrowRight: [1, 0],
			ArrowUp: [0, -1],
			ArrowDown: [0, 1]
		};
		const move = moves[event.key];
		if (!move) return;
		event.preventDefault();
		focusX = Math.min(BOARD_SIZE - 1, Math.max(0, focusX + move[0]));
		focusY = Math.min(BOARD_SIZE - 1, Math.max(0, focusY + move[1]));
		(event.currentTarget as HTMLElement).querySelector<HTMLElement>(`[data-cell="${focusX},${focusY}"]`)?.focus();
	}
</script>

<form
	method="POST"
	action="?/shot"
	use:enhance={({ cancel, formData, formElement }) => {
		const cell = String(formData.get('cell'));
		const [x, y] = cell.split(',').map(Number);
		// The package checks the shot here too, so a repeat never reaches the server.
		if (firing || !canFire || !isValidShot(board, x, y)) return cancel();
		firing = true;
		return async ({ update }) => {
			await update({ reset: false });
			firing = false;
			// SvelteKit moves focus to the top of the page after a form succeeds;
			// put it back on the square that was fired at so keyboard players keep their place.
			formElement.querySelector<HTMLElement>(`[data-cell="${cell}"]`)?.focus();
		};
	}}
>
	<table class="board {kind}" aria-busy={firing}>
		<caption>{caption}</caption>
		<thead>
			<tr>
				<td></td>
				{#each columns as column (column)}<th scope="col">{column}</th>{/each}
			</tr>
		</thead>
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<tbody {onkeydown}>
			{#each rows as row, y (y)}
				<tr>
					<th scope="row">{y + 1}</th>
					{#each row as square (square.key)}
						<td>
							{#if interactive}
								<button
									type="submit"
									name="cell"
									value="{square.x},{square.y}"
									data-cell="{square.x},{square.y}"
									class="square"
									class:ship={square.ship}
									class:hit={square.mark === 'hit'}
									tabindex={square.x === focusX && square.y === focusY ? 0 : -1}
									aria-disabled={square.mark !== null || firing || !canFire}
									aria-label={square.mark || !canFire ? square.label : `Fire at ${square.name}`}
									onfocus={() => ((focusX = square.x), (focusY = square.y))}
								>
									{#if square.mark}<ShotMark mark={square.mark} />{/if}
								</button>
							{:else}
								<div class="square" class:ship={square.ship} class:hit={square.mark === 'hit' && !square.ship}>
									<span class="visually-hidden">{square.label}</span>
									{#if square.mark}<ShotMark mark={square.mark} />{/if}
								</div>
							{/if}
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</form>

<style>
	.board {
		width: 100%;
		border-collapse: separate;
		border-spacing: 2px;
		table-layout: fixed;
	}

	caption {
		margin-bottom: var(--space-2);
		font-weight: 700;
		text-align: left;
	}

	th {
		color: var(--color-text-muted);
		font-size: clamp(0.625rem, 2.5vw, 0.8125rem);
		font-weight: 700;
	}

	tbody th {
		width: 1.25rem;
	}

	td {
		padding: 0;
	}

	.square {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		aspect-ratio: 1;
		padding: 0;
		border: 0;
		border-radius: 3px;
		background-color: var(--sea);
		color: var(--color-text);
	}

	.square.ship {
		background-color: var(--ship);
		color: #ffffff;
	}

	.square.hit {
		background-color: var(--hit-bg);
		color: var(--hit);
	}

	.target button.square {
		cursor: crosshair;
		transition: background-color 0.1s;
	}

	.target button.square:not([aria-disabled='true']):hover {
		background-color: var(--sea-hover);
	}

	.target button.square[aria-disabled='true'] {
		cursor: default;
	}

	button.square:focus-visible {
		outline-offset: 0;
		position: relative;
		z-index: 1;
	}
</style>
