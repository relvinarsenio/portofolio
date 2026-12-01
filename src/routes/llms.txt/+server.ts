import type { RequestHandler } from './$types';
import {
	certificatesData,
	educationData,
	interestsData,
	learningTracks,
	nowActivities,
	projectsData,
	quotesData,
	recentMilestones,
	siteConfig,
	specialLinksData,
	toolsData
} from '$lib/data';

export const GET: RequestHandler = () => {
	const formatDescription = (description: string | readonly string[] | undefined) =>
		typeof description === 'string' ? description : description?.join(' ');

	const navigation = siteConfig.header.menu
		.map(({ title, link }) => {
			const description =
				link === '/projects'
					? `${projectsData.length} proyek dan publikasi.`
					: link === '/about'
						? `${educationData.length} riwayat pendidikan, ${certificatesData.length} sertifikasi, dan ${toolsData.length} kelompok alat.`
						: `${siteConfig.description} ${siteConfig.location}.`;

			return `- [${title}](${link}): ${description}`;
		})
		.join('\n');

	const projects = projectsData
		.map((project) => {
			const publication = project.publication
				? `${project.publication.authors.join(', ')}. ${project.publication.title}. ${project.publication.journal}, Vol. ${project.publication.volume}, Issue ${project.publication.issue}, hlm. ${project.publication.pages} (${project.publication.published}); DOI: ${project.publication.doi}.`
				: undefined;
			const details = [
				project.description,
				project.timeline
					? `${project.timeline.role} (${project.timeline.date}). ${project.timeline.highlights.join(' ')}`
					: undefined,
				publication,
				project.category ? `Kategori: ${project.category}.` : undefined,
				project.tags?.length ? `Teknologi: ${project.tags.join(', ')}.` : undefined
			]
				.filter((detail): detail is string => Boolean(detail))
				.join(' ');

			return `- [${project.title}](${project.href || project.github || '/projects'}): ${details}`;
		})
		.join('\n');

	const activities = nowActivities.map((item) => `- **${item.title}:** ${item.desc}`).join('\n');

	const learning = learningTracks
		.map((track) => `- **${track.step}. ${track.title} (${track.category}):** ${track.desc}`)
		.join('\n');

	const milestones = recentMilestones
		.map((item) => `- **${item.title} (${item.year}):** ${item.detail}`)
		.join('\n');

	const education = educationData
		.map((item) => {
			const details = [
				`${item.role} — ${item.title} (${item.date})${item.location ? `, ${item.location}` : ''}.`,
				formatDescription(item.description),
				item.link ? `[Tautan](${item.link})` : undefined
			].filter((detail): detail is string => Boolean(detail));

			return `- ${details.join(' ')}`;
		})
		.join('\n');

	const certificates = certificatesData
		.map((certificate) => {
			const details = [
				`${certificate.issuer} (${certificate.date})${certificate.credentialId ? `; ID: ${certificate.credentialId}` : ''}.`,
				formatDescription(certificate.description),
				certificate.href ? `[Verifikasi](${certificate.href})` : undefined
			].filter((detail): detail is string => Boolean(detail));

			return `- **${certificate.title}** — ${details.join(' ')}`;
		})
		.join('\n');

	const tools = toolsData
		.map(
			(group) =>
				`- **${group.title}:** ${group.tools.map((tool) => `${tool.href ? `[${tool.name}](${tool.href})` : tool.name} — ${tool.description}`).join('; ')}`
		)
		.join('\n');

	const interests = interestsData
		.map((interest) => `- **${interest.title}:** ${interest.desc}`)
		.join('\n');

	const contactLinks = specialLinksData
		.map((link) => `- [${link.name}](${link.href}): ${link.intro}`)
		.join('\n');

	const quotes = quotesData
		.map(
			(quote) =>
				`- “${quote.content}” — ${quote.author}${quote.source ? ` ([sumber](${quote.source}))` : ''}`
		)
		.join('\n');

	const sections = [
		{ title: 'Fokus utama', content: activities },
		{ title: 'Proyek dan publikasi', content: projects },
		{ title: 'Alur belajar', content: learning },
		{ title: 'Pencapaian terbaru', content: milestones },
		{ title: 'Pendidikan', content: education },
		{ title: 'Sertifikasi', content: certificates },
		{ title: 'Alat dan stack', content: tools },
		{ title: 'Minat dan fokus', content: interests },
		{ title: 'Kontak', content: contactLinks },
		{ title: 'Kutipan', content: quotes }
	];

	const optionalLinks = [
		siteConfig.cvUrl
			? `- [CV PDF](${siteConfig.cvUrl}): Dokumen CV yang disajikan oleh endpoint CV.`
			: undefined,
		'- [Sitemap](/sitemap.xml): Daftar URL halaman utama situs.'
	].filter((link): link is string => Boolean(link));

	const content = `# ${siteConfig.title} \u2014 ${siteConfig.author}

> ${siteConfig.description} — ${siteConfig.location}.

${siteConfig.bio.join('\n\n')}

${siteConfig.status ? `Status profesional: ${siteConfig.status}.` : ''}

## Navigasi\n\n${navigation}

${sections
	.filter((section) => section.content.length > 0)
	.map((section) => `## ${section.title}\n\n${section.content}`)
	.join('\n\n')}

## Optional\n\n${optionalLinks.join('\n')}`.trim();

	return new Response(content, {
		headers: {
			'content-type': 'text/plain; charset=utf-8',
			'cache-control': 'no-store'
		}
	});
};
