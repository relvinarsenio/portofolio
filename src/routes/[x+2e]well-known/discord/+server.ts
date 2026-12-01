import type { RequestHandler } from './$types';

const PROOF = 'dh=8dd3a140df3361e2902413ea9de3274d76736e06';

const HEADERS = {
	'Content-Type': 'text/plain; charset=utf-8',
	'Cache-Control': 'public, max-age=86400, immutable',
	'X-Content-Type-Options': 'nosniff',
} satisfies HeadersInit;

export const GET: RequestHandler = () =>
	new Response(PROOF, {
		status: 200,
		headers: HEADERS,
	});
