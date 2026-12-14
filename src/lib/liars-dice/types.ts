import type { Face, PlacedBid, RoundResult } from '@jakechen/arcade-core';

export interface TablePlayer {
	name: string;
	dice: (Face | null)[];
}

interface Room {
	code: string;
	version: number;
	you: number;
	players: TablePlayer[];
}

interface Table extends Room {
	round: number;
	turn: number;
	bid: PlacedBid | null;
}

export type RoomView =
	| (Room & { phase: 'setup' })
	| (Table & { phase: 'bidding' })
	| (Table & { phase: 'reveal' | 'finished'; result: RoundResult });

export type RoomAction =
	| { type: 'start' }
	| { type: 'bid'; bid: { quantity: number; face: Face } }
	| { type: 'challenge' }
	| { type: 'nextRound' };
