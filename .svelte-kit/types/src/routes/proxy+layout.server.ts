// @ts-nocheck
import type { LayoutServerLoad } from './$types';

export const load = ({ locals }: Parameters<LayoutServerLoad>[0]) => ({
	user: locals.user && { id: locals.user.id, username: locals.user.username }
});
