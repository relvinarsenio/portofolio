import { networkTechnicianCertificate } from './certificates';
import { projectsData } from './projects';
import type { ActivityItem, LearningTrackItem, MilestoneItem, InterestItem } from '$lib/types';

export const nowActivities: ActivityItem[] = [
	{
		icon: 'linux',
		title: 'Linux Server Administration',
		desc: 'Mengelola server Linux, virtual environment, dan otomasi shell script.'
	},
	{
		icon: 'cpp',
		title: 'System Benchmarking & C++',
		desc: 'Mengembangkan tools benchmarking disk I/O asinkron (io_uring) dan diagnostik sistem berbasis C++23.'
	},
	{
		icon: networkTechnicianCertificate.icon ?? 'certificate',
		title: 'Networking & Infrastructure',
		desc: `Memegang sertifikasi ${networkTechnicianCertificate.title} dari ${networkTechnicianCertificate.issuer} (${networkTechnicianCertificate.date}) dan mendalami konfigurasi routing, switching, serta jaringan komputer.`
	}
];

export const learningTracks: LearningTrackItem[] = [
	{
		step: '01',
		icon: 'linux',
		category: 'Sistem Inti',
		title: 'Asynchronous I/O & Kernel',
		desc: 'Mendalami io_uring, direct I/O (O_DIRECT), serta optimalisasi throughput disk dan performa jaringan Linux.'
	},
	{
		step: '02',
		icon: 'cpp',
		category: 'Performa Sistem',
		title: 'C++23 & System Programming',
		desc: 'Menerapkan standar C++23, manajemen memori tingkat rendah, multithreading, dan arsitektur CLI tools.'
	},
	{
		step: '03',
		icon: 'network',
		category: 'Infrastruktur',
		title: 'Network & Virtual Environment',
		desc: 'Mengelola administrasi jaringan terstruktur, TCP/IP protocol stack, dan isolasi lingkungan server virtual.'
	}
];

export const recentMilestones: MilestoneItem[] = [
	{
		year: networkTechnicianCertificate.date,
		icon: networkTechnicianCertificate.icon ?? 'certificate',
		title: networkTechnicianCertificate.title,
		detail: `${networkTechnicianCertificate.issuer} — ${networkTechnicianCertificate.description ?? ''}`
	},
	...projectsData.flatMap((project) =>
		project.milestone
			? [
					{
						year: project.milestone.year,
						icon: project.milestone.icon,
						title: project.title,
						detail: project.milestone.detail
					}
				]
			: []
	)
].sort((left, right) => Number(right.year) - Number(left.year));

export const interestsData: InterestItem[] = [
	{
		icon: 'linux',
		title: 'Linux & Kernel I/O',
		desc: 'Saya mendalami system calls Linux serta penggunaan io_uring dan O_DIRECT untuk mengukur performa disk secara asinkron.'
	},
	{
		icon: 'network',
		title: 'Networking & Homelab',
		desc: 'Saya mempelajari routing, switching, virtualisasi, dan administrasi server.'
	},
	{
		icon: 'code',
		title: 'C++ & System Tooling',
		desc: 'C++23 saya gunakan untuk system programming, multithreading, dan membuat CLI tools.'
	}
];
