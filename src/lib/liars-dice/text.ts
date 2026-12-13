<<<<<<< HEAD
import type { Bid, RoundResult } from '@jakechen/arcade-core';
import type { TablePlayer } from './types.js';
=======
import type { Bid, Player, RoundResult } from '@jakechen/arcade-core';
>>>>>>> 23a7e8c4e8cc32d7140cd29970086a6b54288d28

export const diceText = (count: number) => `${count} ${count === 1 ? 'die' : 'dice'}`;

export const bidText = ({ quantity, face }: Bid) => `${diceText(quantity)} showing ${face}`;

<<<<<<< HEAD
export function resultText(players: TablePlayer[], { bid, challenger, loser, count }: RoundResult): string {
=======
export function resultText(players: Player[], { bid, challenger, loser, count }: RoundResult): string {
>>>>>>> 23a7e8c4e8cc32d7140cd29970086a6b54288d28
	const found = count === 1 ? 'There was 1' : `There were ${count}`;
	return (
		`${players[challenger].name} called ${players[bid.player].name} a liar for bidding ${bidText(bid)}. ` +
		`${found}, so ${players[loser].name} loses a die.`
	);
}
