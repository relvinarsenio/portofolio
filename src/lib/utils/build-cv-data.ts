import type {
	CertificateItem,
	ProjectItem,
	SiteConfig,
	TimelineItem,
	ToolGroup
} from '../types';

interface CvContact {
	href: string;
}

export interface CvSourceData {
	siteConfig: Pick<SiteConfig, 'author' | 'location' | 'bio'>;
	contactsData: {
		email: CvContact;
		github: CvContact;
		linkedin: CvContact;
	};
	educationData: readonly TimelineItem[];
	certificatesData: readonly Pick<
		CertificateItem,
		'title' | 'issuer' | 'date' | 'description'
	>[];
	projectsData: readonly ProjectItem[];
	toolsData: readonly ToolGroup[];
}

export interface CvEducation {
	institution: string;
	degree: string;
	location: string | undefined;
	date: string;
	gpa: string;
	details: readonly string[];
}

export interface CvProject {
	role: string;
	title: string;
	start: string;
	end: string;
	highlights: readonly string[];
}

export interface CvPublication {
	title: string;
	doi: string;
	journal: string;
	published: string;
	accreditation: string;
}

export interface CvCertificate {
	title: string;
	issuer: string;
	date: string;
	description: string;
}

export interface CvSkillGroup {
	title: string;
	tools: string[];
}

export interface CvDocument {
	author: string;
	location: string;
	phone: string;
	email: string;
	github: string;
	linkedin: string;
	summary: readonly string[];
	education: CvEducation[];
	projects: CvProject[];
	publications: CvPublication[];
	certificates: CvCertificate[];
	skills: CvSkillGroup[];
}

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
	'Bash Shell': 'Bash'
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

function translateProjectTitle(title: string): string {
	const baseTitle = title.split(' — ')[0] ?? title;

	return projectTitleTranslations[baseTitle] ?? baseTitle;
}

function formatEducation(item: TimelineItem): CvEducation {
	const ipk = item.role.match(/\(IPK:\s*([\d.]+)\)/i);

	return {
		institution: item.title,
		degree: item.role.replace(/\s*\(IPK:\s*[\d.]+\)/i, ''),
		location: item.location,
		date: localizeDate(item.date),
		gpa: ipk?.[1].replace('.', ',') ?? '',
		details: item.description ?? []
	};
}

function formatProject(project: ProjectItem): CvProject | undefined {
	if (!project.timeline) {
		return undefined;
	}

	const [start, end = ''] = localizeDate(project.timeline.date).split(' – ');

	return {
		role: translateRole(project.timeline.role),
		title: translateProjectTitle(project.title),
		start,
		end,
		highlights: project.timeline.highlights
	};
}

function formatPublication(project: ProjectItem): CvPublication | undefined {
	if (!project.publication || !project.href) {
		return undefined;
	}

	const accreditation = project.tags?.find((tag) => /^SINTA \d+$/.test(tag));

	return {
		title: project.publication.title.replace(
			'Linux asynchronous I/O',
			'linux asynchronous I/O'
		),
		doi: project.publication.doi,
		journal: project.publication.journal.split(':')[0]?.trim() ?? project.publication.journal,
		published: project.publication.published,
		accreditation: accreditation?.replace('SINTA', 'Sinta') ?? ''
	};
}

export function buildCvData(source: CvSourceData): CvDocument {
	return {
		author: source.siteConfig.author,
		location: source.siteConfig.location,
		phone: '+62895640463626',
		email: source.contactsData.email.href.replace(/^mailto:/, ''),
		github: source.contactsData.github.href,
		linkedin: source.contactsData.linkedin.href,
		summary: source.siteConfig.bio,
		education: source.educationData.map(formatEducation),
		projects: source.projectsData.flatMap((project) => {
			const formattedProject = formatProject(project);

			return formattedProject ? [formattedProject] : [];
		}),
		publications: source.projectsData.flatMap((project) => {
			const formattedPublication = formatPublication(project);

			return formattedPublication ? [formattedPublication] : [];
		}),
		certificates: source.certificatesData.map(({ title, issuer, date, description }) => ({
			title,
			issuer,
			date,
			description: Array.isArray(description)
				? description.join(' ')
				: (description ?? '')
		})),
		skills: source.toolsData.map(({ title, tools }) => ({
			title,
			tools: tools.map(({ name }) => toolTranslations[name] ?? name)
		}))
	};
}
