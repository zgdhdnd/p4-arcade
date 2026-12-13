// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { User } from '#lib/battleship/types.js';

declare global {
	namespace App {
		interface Locals {
			user: User | null;
			/** The session token from the cookie, sent to arcade-api on the user's behalf. */
			token: string | null;
		}
	}
}

export {};
