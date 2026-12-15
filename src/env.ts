import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	API_URL: {
		description: 'Base URL of arcade-api, without a trailing slash.',
		schema: (value) => (value || 'http://localhost:3000').replace(/\/$/, '')
	}
});
