import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { buildCvData } from './build-cv-data';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

const server = await createServer({
	root: projectRoot,
	configFile: resolve(projectRoot, 'vite.config.ts'),
	server: { middlewareMode: true },
	appType: 'custom'
});

try {
	const { siteConfig } = (await server.ssrLoadModule(
		'/src/lib/data/site.ts'
	)) as typeof import('../data/site');
	const { contactsData } = (await server.ssrLoadModule(
		'/src/lib/data/contacts.ts'
	)) as typeof import('../data/contacts');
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

	const cvData = buildCvData({
		siteConfig,
		contactsData,
		educationData,
		certificatesData,
		projectsData,
		toolsData
	});

	const outputPath = resolve(projectRoot, '.svelte-kit/cv-data.json');
	await mkdir(resolve(projectRoot, '.svelte-kit'), { recursive: true });
	await writeFile(outputPath, `${JSON.stringify(cvData, null, '\t')}\n`, 'utf8');
} finally {
	await server.close();
}
