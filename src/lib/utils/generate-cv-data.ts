import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const roleTranslations: Record<string, string> = {
	'Proyek Tugas Akhir': 'Proyek Tugas Akhir',
	'Windows Application Development': 'Pengembangan Aplikasi Windows',
	'Mobile & Digital Forensic Project': 'Proyek Aplikasi Seluler & Forensik Digital',
	'Backend & Linux Development': 'Pengembangan Backend & Linux',
	'Web Application Development': 'Pengembangan Aplikasi Web'
};
const projectTitleTranslations: Record<string, string> = {
	'whereis for Windows': 'whereis untuk Windows'
};
const toolTranslations: Record<string, string> = {
	'Bash Shell': 'Bash',
	'Virtual Environment': 'Virtualisasi',
	Networking: 'Jaringan Komputer'
};
const monthTranslations: Record<string, string> = {
	January: 'Januari',
	February: 'Februari',
	March: 'Maret',
	April: 'April',
	May: 'Mei',
	June: 'Juni',
	July: 'Juli',
	August: 'Agustus',
	September: 'September',
	October: 'Oktober',
	November: 'November',
	December: 'Desember'
};

function localizeDate(date: string): string {
	return date
		.replace(
			/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g,
			(month) => monthTranslations[month]
		)
		.replace(/\s*-\s*/g, ' – ');
}

function translateRole(role: string): string {
	const translatedRole = roleTranslations[role];

	if (!translatedRole) {
		throw new Error(`Label peran proyek belum diterjemahkan: ${role}`);
	}

	return translatedRole;
}

const server = await createServer({
	configFile: resolve(projectRoot, 'vite.config.ts'),
	server: { middlewareMode: true },
	appType: 'custom'
});

try {
	const { siteConfig } = (await server.ssrLoadModule(
		'/src/lib/data/site.ts'
	)) as typeof import('../data/site');
	const { educationData } = (await server.ssrLoadModule(
		'/src/lib/data/education.ts'
	)) as typeof import('../data/education');
	const { certificatesData } = (await server.ssrLoadModule(
		'/src/lib/data/certificates.ts'
	)) as typeof import('../data/certificates');
	const { projectsData } = (await server.ssrLoadModule(
		'/src/lib/data/projects.ts'
	)) as typeof import('../data/projects');
	const { toolsData } = (await server.ssrLoadModule(
		'/src/lib/data/tools.ts'
	)) as typeof import('../data/tools');
	const socialLinks = siteConfig.footer.social;

	function socialHref(label: string): string {
		const href = socialLinks.find((social) => social.label === label)?.href;

		if (!href) {
			throw new Error(`Tautan ${label} tidak ditemukan pada data situs.`);
		}

		return href;
	}

	const cvData = {
		author: siteConfig.author,
		location: siteConfig.location,
		phone: '+62895640463626',
		email: socialHref('Email').replace(/^mailto:/, ''),
		github: socialHref('GitHub'),
		linkedin: socialHref('LinkedIn'),
		summary: siteConfig.bio,
		education: educationData.map(({ title, role, date, location, description }) => {
			const ipk = role.match(/\(IPK:\s*([\d.]+)\)/i);

			return {
				institution: title,
				degree: role.replace(/\s*\(IPK:\s*[\d.]+\)/i, ''),
				location,
				date: localizeDate(date),
				gpa: ipk?.[1].replace('.', ',') ?? '',
				details: description
			};
		}),
		projects: projectsData.flatMap(({ title, timeline }) => {
			if (!timeline) {
				return [];
			}

			const [start, end = ''] = localizeDate(timeline.date).split(' – ');

			return [
				{
					role: translateRole(timeline.role),
					title:
						projectTitleTranslations[title.split(' — ')[0] ?? title] ??
						title.split(' — ')[0] ??
						title,
					start,
					end,
					highlights: timeline.highlights
				}
			];
		}),
		publications: projectsData.flatMap(({ publication, href, tags }) => {
			if (!publication || !href) {
				return [];
			}

			const accreditation = tags?.find((tag) => /^SINTA \d+$/.test(tag));
			const publicationUrl = new URL(href);
			const lastPathSegment = publicationUrl.pathname.split('/').filter(Boolean).at(-1);

			return [
				{
					title: publication.title.replace('Linux asynchronous I/O', 'linux asynchronous I/O'),
					href,
					displayHref: lastPathSegment
						? `${publicationUrl.hostname}/.../${lastPathSegment}`
						: publicationUrl.hostname,
					journal: publication.journal.split(':')[0]?.trim() ?? publication.journal,
					published: publication.published,
					accreditation: accreditation?.replace('SINTA', 'Sinta') ?? ''
				}
			];
		}),
		certificates: certificatesData.map(({ title, issuer, date, description }) => ({
			title,
			issuer,
			date,
			description: Array.isArray(description) ? description.join(' ') : (description ?? '')
		})),
		skills: toolsData.map(({ title, tools }) => ({
			title,
			tools: tools.map(({ name }) => toolTranslations[name] ?? name)
		}))
	};

	const outputPath = resolve(projectRoot, '.svelte-kit/cv-data.json');
	await mkdir(resolve(projectRoot, '.svelte-kit'), { recursive: true });
	await writeFile(outputPath, JSON.stringify(cvData));
} finally {
	await server.close();
}
