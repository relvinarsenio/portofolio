import type { RequestHandler } from './$types';
import { read } from '$app/server';
import cvUrl from '$lib/assets/cv.pdf';
import { siteConfig } from '$lib/data';

export const prerender = false;

export const GET: RequestHandler = async ({ url }) => {
	const res = read(cvUrl);
	const disposition = url.searchParams.has('uuid') ? 'attachment' : 'inline';
	const filename = `CV - ${siteConfig.author}.pdf`;

	return new Response(res.body, {
		headers: {
			'Content-Type': 'application/pdf',
			'Content-Disposition': `${disposition}; filename="${filename}"`
		}
	});
};
