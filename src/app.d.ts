import type { User } from '#lib/battleship/types.js';

declare global {
	namespace App {
		interface Locals {
			user: User | null;
			token: string | null;
		}
	}
}

export {};
