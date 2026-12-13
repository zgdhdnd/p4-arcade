<script lang="ts">
	import { enhance } from '$app/forms';
	import {
		BOARD_SIZE,
		FLEET,
		canPlaceShip,
		createRandomBoard,
		isValidFleet,
		type Ship,
		type ShipName
	} from '@jakechen/arcade-core';

	// Starts from the fleet the server placed randomly. Players can drag ships around,
	// or just lock in the random layout.
	let { initialShips }: { initialShips: Ship[] } = $props();

	// svelte-ignore state_referenced_locally
	let ships = $state<Ship[]>(initialShips.map((ship) => ({ ...ship })));
	let message = $state('Drag a ship to move it. Double-click or press R to rotate.');
	let saving = $state(false);

	const docked = $derived(FLEET.filter(({ name }) => !ships.some((ship) => ship.name === name)));
	const complete = $derived(isValidFleet(ships));
	const columns = 'ABCDEFGHIJ';

	const where = (ship: Ship) => `${columns[ship.x]}${ship.y + 1}, ${ship.horizontal ? 'across' : 'down'}`;

	/** Puts a ship at a spot if it fits there. Returns whether it did. */
	function place(ship: Ship): boolean {
		if (!canPlaceShip(ships, ship)) {
			message = `The ${ship.name} doesn't fit there.`;
			return false;
		}
		ships = [...ships.filter((other) => other.name !== ship.name), ship];
		message = `${ship.name} at ${where(ship)}.`;
		return true;
	}

	/** Places a docked ship in the first open spot, for keyboard users. */
	function placeAnywhere(name: ShipName, size: number) {
		for (const horizontal of [true, false]) {
			for (let y = 0; y < BOARD_SIZE; y++) {
				for (let x = 0; x < BOARD_SIZE; x++) {
					if (canPlaceShip(ships, { name, size, x, y, horizontal })) {
						place({ name, size, x, y, horizontal });
						return;
					}
				}
			}
		}
	}

	function rotate(ship: Ship) {
		if (!place({ ...ship, horizontal: !ship.horizontal })) message = `No room to turn the ${ship.name}.`;
	}

	function remove(name: ShipName) {
		ships = ships.filter((ship) => ship.name !== name);
		message = `${name} moved back to the dock.`;
	}

	// Dragging, with pointer events so it works with a mouse, a pen or a finger.
	let grid: HTMLDivElement;
	let drag = $state<{
		name: ShipName;
		size: number;
		horizontal: boolean;
		grab: number;
		x: number;
		y: number;
		/** Whether the pointer is over the board right now. */
		over: boolean;
	} | null>(null);
	const preview = $derived(
		drag?.over ? { name: drag.name, size: drag.size, horizontal: drag.horizontal, x: drag.x, y: drag.y } : null
	);
	const previewFits = $derived(preview !== null && canPlaceShip(ships, preview));

	function startDrag(event: PointerEvent, ship: { name: ShipName; size: number; horizontal: boolean }) {
		const target = event.currentTarget as HTMLElement;
		const box = target.getBoundingClientRect();
		const along = ship.horizontal ? (event.clientX - box.left) / box.width : (event.clientY - box.top) / box.height;
		target.setPointerCapture(event.pointerId);
		// `grab` is which square of the ship is under the pointer, so it doesn't jump.
		drag = { ...ship, grab: Math.min(ship.size - 1, Math.floor(along * ship.size)), x: 0, y: 0, over: false };
		moveDrag(event);
	}

	function moveDrag(event: PointerEvent) {
		if (!drag) return;
		const box = grid.getBoundingClientRect();
		const cellX = Math.floor(((event.clientX - box.left) / box.width) * BOARD_SIZE);
		const cellY = Math.floor(((event.clientY - box.top) / box.height) * BOARD_SIZE);
		drag.over = cellX >= 0 && cellX < BOARD_SIZE && cellY >= 0 && cellY < BOARD_SIZE;
		drag.x = drag.horizontal ? cellX - drag.grab : cellX;
		drag.y = drag.horizontal ? cellY : cellY - drag.grab;
	}

	function endDrag() {
		if (preview && previewFits) place(preview);
		drag = null;
	}

	function onShipKey(event: KeyboardEvent, ship: Ship) {
		const moves: Record<string, [number, number]> = {
			ArrowLeft: [-1, 0],
			ArrowRight: [1, 0],
			ArrowUp: [0, -1],
			ArrowDown: [0, 1]
		};
		const move = moves[event.key];
		if (move) {
			event.preventDefault();
			place({ ...ship, x: ship.x + move[0], y: ship.y + move[1] });
		} else if (event.key === 'r' || event.key === 'R') {
			rotate(ship);
		} else if (event.key === 'Delete' || event.key === 'Backspace') {
			remove(ship.name);
		}
	}
</script>

<div class="placer">
	<div class="board-area">
		<div
			class="grid"
			bind:this={grid}
			role="group"
			aria-label="Your board. Select a ship, then use the arrow keys to move it, R to rotate it, or Delete to take it off."
		>
			{#each ships as ship (ship.name)}
				<button
					type="button"
					class="ship"
					class:dragging={drag?.name === ship.name}
					class:vertical={!ship.horizontal}
					style:left="{ship.x * 10}%"
					style:top="{ship.y * 10}%"
					style:width="{(ship.horizontal ? ship.size : 1) * 10}%"
					style:height="{(ship.horizontal ? 1 : ship.size) * 10}%"
					aria-label="{ship.name}, {ship.size} squares, at {where(ship)}"
					onpointerdown={(event) => startDrag(event, ship)}
					onpointermove={moveDrag}
					onpointerup={endDrag}
					ondblclick={() => rotate(ship)}
					onkeydown={(event) => onShipKey(event, ship)}
				>
					<span aria-hidden="true">{ship.name}</span>
				</button>
			{/each}

			{#if preview}
				<div
					class="preview"
					class:bad={!previewFits}
					aria-hidden="true"
					style:left="{preview.x * 10}%"
					style:top="{preview.y * 10}%"
					style:width="{(preview.horizontal ? preview.size : 1) * 10}%"
					style:height="{(preview.horizontal ? 1 : preview.size) * 10}%"
				></div>
			{/if}
		</div>
	</div>

	<div class="side">
		<h3>Dock</h3>
		{#if docked.length === 0}
			<p class="note">All five ships are on the board.</p>
		{:else}
			<ul class="dock">
				{#each docked as ship (ship.name)}
					<li>
						<button
							type="button"
							class="docked"
							style:--size={ship.size}
							aria-label="{ship.name}, {ship.size} squares. Press Enter to put it on the board."
							onpointerdown={(event) => startDrag(event, { ...ship, horizontal: true })}
							onpointermove={moveDrag}
							onpointerup={endDrag}
							onclick={(event) => event.detail === 0 && placeAnywhere(ship.name, ship.size)}
						>
							<span aria-hidden="true">{ship.name}</span>
						</button>
					</li>
				{/each}
			</ul>
		{/if}

		<div class="tools">
			<button class="button button--secondary" type="button" onclick={() => ((ships = createRandomBoard().ships), (message = 'Ships shuffled.'))}>
				Shuffle
			</button>
			<button class="button button--secondary" type="button" onclick={() => ((ships = []), (message = 'All ships are in the dock.'))}>
				Clear
			</button>
		</div>

		<p class="note" role="status">{message}</p>

		<form
			method="POST"
			action="?/ships"
			use:enhance={() => {
				saving = true;
				return async ({ update }) => {
					await update();
					saving = false;
				};
			}}
		>
			<input type="hidden" name="ships" value={JSON.stringify(ships)} />
			<button class="button" type="submit" disabled={!complete || saving}>
				{saving ? 'Saving…' : complete ? 'Lock in my ships' : 'Place all five ships first'}
			</button>
		</form>
	</div>
</div>

<style>
	.placer {
		display: grid;
		gap: var(--space-4);
	}

	@media (min-width: 48rem) {
		.placer {
			grid-template-columns: minmax(0, 28rem) minmax(12rem, 1fr);
		}
	}

	.grid {
		position: relative;
		aspect-ratio: 1;
		border-radius: var(--radius);
		background-color: var(--sea);
		/* Ten-by-ten grid lines. */
		background-image:
			linear-gradient(to right, var(--sea-line) 1px, transparent 1px),
			linear-gradient(to bottom, var(--sea-line) 1px, transparent 1px);
		background-size: 10% 10%;
		touch-action: none;
	}

	.ship,
	.preview {
		position: absolute;
		padding: 2px;
		border: 0;
		border-radius: 6px;
		background-clip: content-box;
	}

	.ship {
		background-color: var(--ship);
		color: #ffffff;
		font-size: clamp(0.5rem, 2vw, 0.75rem);
		font-weight: 700;
		text-transform: uppercase;
		cursor: grab;
		touch-action: none;
		overflow: hidden;
	}

	.ship.dragging {
		opacity: 0.4;
	}

	/* Vertical ships read their name downwards so it fits. */
	.ship.vertical span {
		writing-mode: vertical-rl;
	}

	.preview {
		background-color: var(--color-success);
		opacity: 0.6;
		pointer-events: none;
	}

	.preview.bad {
		background-color: var(--color-danger);
	}

	.dock {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		margin: 0 0 var(--space-3);
		padding: 0;
		list-style: none;
	}

	.docked {
		width: calc(var(--size) * 2rem);
		height: 2rem;
		border: 0;
		border-radius: 6px;
		background-color: var(--ship);
		color: #ffffff;
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		cursor: grab;
		touch-action: none;
	}

	.tools {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.note {
		color: var(--color-text-muted);
	}

	h3 {
		margin-top: 0;
	}
</style>
