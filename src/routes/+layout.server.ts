import type { LayoutServerLoad } from './$types';

// Only the username and id reach the browser, for the navbar.
export const load: LayoutServerLoad = ({ locals }) => ({
	user: locals.user && { id: locals.user.id, username: locals.user.username }
});
