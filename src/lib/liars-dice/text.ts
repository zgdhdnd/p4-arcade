import { LIARS_DICE, type Bid, type RoomState, type RoundResult } from '@jakechen/arcade-core';

const dice = (count: number) => `${count} ${count === 1 ? 'die' : 'dice'}`;

export const bidText = ({ quantity, face }: Bid) => `${dice(quantity)} showing ${face}`;

export const nameOf = (room: RoomState, id: string | null) =>
	room.players.find((player) => player.id === id)?.username ?? 'Someone';

export function resultText(room: RoomState, result: RoundResult): string {
	const loser = nameOf(room, result.loserId);
	if (result.reason === 'timeout') return `${loser} ran out of time and loses a die.`;
	if (result.reason === 'left') return `${loser} left the game.`;

	const { bid, count } = result;
	const found = count === 1 ? 'There was 1' : `There were ${count}`;
	return (
		`${nameOf(room, result.challengerId)} called ${nameOf(room, bid.playerId)} a liar for bidding ${bidText(bid)}. ` +
		`${found}, so ${loser} loses a die.`
	);
}

export function statusText(room: RoomState): string {
	if (room.status === 'lobby') {
		const missing = LIARS_DICE.minPlayers - room.players.filter((player) => player.connected).length;
		return missing > 0
			? `Waiting for ${missing} more ${missing === 1 ? 'player' : 'players'}.`
			: 'Enough players are here. Anyone can start the game.';
	}
	if (room.status === 'finished') {
		return room.winner === room.you?.id ? 'You won! You have the last dice on the table.' : `${nameOf(room, room.winner)} won.`;
	}
	if (room.status === 'paused') return 'Paused. Waiting for another player to come back.';
	if (room.status === 'reveal') {
		return `${room.lastRound ? resultText(room, room.lastRound) : ''} ${nameOf(room, room.turn)} starts the next round.`;
	}

	const lastBid = room.bid ? `${nameOf(room, room.bid.playerId)} bid ${bidText(room.bid)}. ` : '';
	if (room.turn !== room.you?.id) return `${lastBid}${nameOf(room, room.turn)} is deciding.`;
	return room.bid ? `${lastBid}Your turn: raise it or call liar.` : 'Your turn: make the first bid.';
}
