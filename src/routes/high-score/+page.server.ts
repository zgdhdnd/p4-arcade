import { error } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';
import type { PageServerLoad } from './$types';

interface HighScore {
	id: string;
	username: string;
	wins: number;
}

export const load: PageServerLoad = async () => {
	const { ok, status, data } = await api<{ scores: HighScore[] }>('/api/high-scores');
	if (!ok) error(status, data.error ?? 'Could not load the high scores.');

	return { scores: data.scores };
};
