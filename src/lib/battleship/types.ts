import type { BattleshipBoard } from '@jakechen/arcade-core';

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
	you: string | null;
	boards: Record<string, BattleshipBoard>;
}

export interface GameLists {
	waiting: GameSummary[];
	mine: GameSummary[];
	finished: GameSummary[];
}
