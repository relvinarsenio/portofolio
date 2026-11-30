import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { buildCvData, type CvSourceData } from './build-cv-data';

const source: CvSourceData = {
	siteConfig: {
		author: 'Example Author',
		location: 'Lampung, Indonesia',
		bio: ['First summary.', 'Second summary.']
	},
	contactsData: {
		email: { href: 'mailto:example@example.com' },
		github: { href: 'https://github.com/example' },
		linkedin: { href: 'https://linkedin.com/in/example' }
	},
	educationData: [
		{
			title: 'Example University',
			role: 'Sarjana (S1) Teknik Informatika (IPK: 3.85)',
			date: 'September 2022 - November 2026',
			location: 'Lampung, Indonesia',
			description: ['Studied computer science.']
		}
	],
	certificatesData: [
		{
			title: 'Network Certification',
			issuer: 'Example Issuer',
			date: '2026',
			description: ['First sentence.', 'Second sentence.']
		}
	],
	projectsData: [
		{
			title: 'whereis for Windows — Native File Lookup Utility',
			description: 'A Windows utility.',
			href: 'https://github.com/example/whereis',
			category: 'Program',
			timeline: {
				role: 'Windows Application Development',
				date: 'January 2025 - March 2026',
				order: 1,
				highlights: ['Implemented file lookup.']
			}
		},
		{
			title: 'Research Publication',
			description: 'A research project.',
			href: 'https://example.com/publication',
			category: 'Publikasi',
			tags: ['SINTA 3'],
			publication: {
				authors: ['Example Author'],
				title: 'Linux asynchronous I/O benchmarking',
				journal: 'Example Journal: Volume 1',
				doi: '10.1234/example',
				published: '2026',
				volume: '1',
				issue: '2',
				pages: '10-20'
			}
		},
		{
			title: 'Website Only Project',
			description: 'This project has no CV timeline.',
			href: 'https://example.com'
		}
	],
	toolsData: [
		{
			title: 'Development Tools',
			tools: [
				{
					name: 'Bash Shell',
					description: 'Shell scripting.',
					href: 'https://www.gnu.org/software/bash/'
				},
				{
					name: 'Git',
					description: 'Version control.',
					href: 'https://git-scm.com/'
				}
			]
		}
	]
};

describe('buildCvData', () => {
	test('maps portfolio data into the CV document shape', () => {
		const result = buildCvData(source);

		assert.equal(result.author, 'Example Author');
		assert.equal(result.email, 'example@example.com');
		assert.deepEqual(result.summary, ['First summary.', 'Second summary.']);
	});

	test('formats education dates and extracts GPA', () => {
		const [education] = buildCvData(source).education;

		assert.deepEqual(education, {
			institution: 'Example University',
			degree: 'Sarjana (S1) Teknik Informatika',
			location: 'Lampung, Indonesia',
			date: 'September 2022 – November 2026',
			gpa: '3,85',
			details: ['Studied computer science.']
		});
	});

	test('translates project roles and formats project date ranges', () => {
		const [project] = buildCvData(source).projects;

		assert.deepEqual(project, {
			role: 'Pengembangan Aplikasi Windows',
			title: 'whereis untuk Windows',
			start: 'Januari 2025',
			end: 'Maret 2026',
			highlights: ['Implemented file lookup.']
		});
	});

	test('includes publications with an accreditation label', () => {
		const [publication] = buildCvData(source).publications;

		assert.deepEqual(publication, {
			title: 'linux asynchronous I/O benchmarking',
			doi: '10.1234/example',
			journal: 'Example Journal',
			published: '2026',
			accreditation: 'Sinta 3'
		});
	});

	test('joins certificate descriptions and translates tool names', () => {
		const result = buildCvData(source);

		assert.equal(result.certificates[0]?.description, 'First sentence. Second sentence.');
		assert.deepEqual(result.skills[0]?.tools, ['Bash', 'Git']);
	});

	test('omits projects without a timeline and publications without publication metadata', () => {
		const result = buildCvData(source);

		assert.equal(result.projects.length, 1);
		assert.equal(result.publications.length, 1);
	});

	test('fails when a project role has no translation', () => {
		const sourceWithUnknownRole: CvSourceData = {
			...source,
			projectsData: [
				{
					title: 'Unknown Role Project',
					description: 'A project.',
					timeline: {
						role: 'Unmapped Role',
						date: '2026',
						order: 1,
						highlights: []
					}
				}
			]
		};

		assert.throws(
			() => buildCvData(sourceWithUnknownRole),
			{ message: 'Label peran proyek belum diterjemahkan: Unmapped Role' }
		);
	});
});
