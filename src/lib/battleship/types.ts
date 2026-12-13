import type { BattleshipBoard } from '@jakechen/arcade-core';

/** Shapes of the data arcade-api sends back. */

export interface User {
	id: string;
	email: string;
	username: string;
}

export type GameStatus = 'waiting' | 'placing' | 'playing' | 'finished';

export interface GameSummary {
	id: string;
	status: GameStatus;
	players: { id: string; username: string }[];
	turn: string | null;
	winner: string | null;
	version: number;
	createdAt: string;
	updatedAt: string;
}

export interface GameView extends GameSummary {
	players: { id: string; username: string; ready: boolean }[];
	/** The viewer's player id, or null for anyone who isn't playing. */
	you: string | null;
	/** Keyed by player id. The opponent's board only includes sunk ships. */
	boards: Record<string, BattleshipBoard>;
}

export interface GameLists {
	waiting: GameSummary[];
	mine: GameSummary[];
	finished: GameSummary[];
}
