import type { Handle, HandleServerError } from '@sveltejs/kit/hooks';
import { getErrorPresentation } from '$lib/errors';
import { siteConfig } from '$lib/data';

export const handle: Handle = async ({ event, resolve }) => {
	return resolve(event, {
		transformPageChunk: ({ html }) => {
			return html.replace('%app.title%', `${siteConfig.title} \u2014 ${siteConfig.author}`);
		}
	});
};

export const handleError: HandleServerError = ({ error, event }) => {
	const status =
		typeof error === 'object' &&
		error !== null &&
		'status' in error &&
		typeof error.status === 'number'
			? error.status
			: 500;

	console.error('Kesalahan server tidak tertangani', error, {
		status,
		method: event.request.method,
		path: event.url.pathname
	});

	return {
		message: getErrorPresentation(status).message
	};
};
