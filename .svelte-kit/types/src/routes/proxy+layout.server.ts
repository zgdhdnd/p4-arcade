// @ts-nocheck
import type { LayoutServerLoad } from './$types';

// Only the username and id reach the browser, for the navbar.
export const load = ({ locals }: Parameters<LayoutServerLoad>[0]) => ({
	user: locals.user && { id: locals.user.id, username: locals.user.username }
});
