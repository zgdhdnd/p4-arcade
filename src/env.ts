import { defineEnvVars } from '@sveltejs/kit/env';

// Server-only settings, read when the app starts. Set them in Render's dashboard, never in the repo.
export const variables = defineEnvVars({
	API_URL: {
		description: 'Base URL of arcade-api, without a trailing slash.',
		schema: (value) => (value || 'http://localhost:3000').replace(/\/$/, '')
	}
});
