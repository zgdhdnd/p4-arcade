import type { Bid, RoundResult } from '@jakechen/arcade-core';
import type { TablePlayer } from './types.js';

export const diceText = (count: number) => `${count} ${count === 1 ? 'die' : 'dice'}`;

export const bidText = ({ quantity, face }: Bid) => `${diceText(quantity)} showing ${face}`;

export function resultText(players: TablePlayer[], { bid, challenger, loser, count }: RoundResult): string {
	const found = count === 1 ? 'There was 1' : `There were ${count}`;
	return (
		`${players[challenger].name} called ${players[bid.player].name} a liar for bidding ${bidText(bid)}. ` +
		`${found}, so ${players[loser].name} loses a die.`
	);
}
