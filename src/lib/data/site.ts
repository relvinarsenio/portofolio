import type { SiteConfig } from '$lib/types';
import photoProfile from '$lib/assets/photo-profile.jpeg?enhanced';
import {
	juniorNetworkAdministratorCertificate,
	networkTechnicianCertificate
} from './certificates';
import { educationData } from './education';

const undergraduateEducation = educationData[0];
const degree = undergraduateEducation.role.replace(/\s*\(IPK:[^)]+\)/, '');

export const siteConfig: SiteConfig = {
	title: 'Portofolio',
	author: 'Rizky Juniardi',
	description: 'System Administrator & C++ Developer',
	location: 'Lampung, Indonesia',
	status: 'Menerima Peluang Kerja',
	statusUrl: 'https://github.com/relvinarsenio',
	cvUrl: '/api/cv',
	avatar: photoProfile,
	bio: [
		`Lulusan ${degree} dari ${undergraduateEducation.title} dengan minat pada administrasi server dan jaringan, pengembangan perangkat lunak, serta infrastruktur cloud.`,
		`Memiliki sertifikasi ${networkTechnicianCertificate.title} dari ${networkTechnicianCertificate.issuer} dan ${juniorNetworkAdministratorCertificate.title} dari ${juniorNetworkAdministratorCertificate.issuer}. Saya juga mendalami virtualisasi server, khususnya menggunakan Hyper-V.`
	],
	header: {
		menu: [
			{ title: 'Beranda', link: '/' },
			{ title: 'Proyek', link: '/projects' },
			{ title: 'Tentang', link: '/about' }
		]
	},
	footer: {
		year: new Date().getFullYear(),
		credits: true,
		social: [
			{ icon: 'github', label: 'GitHub', href: 'https://github.com/relvinarsenio' },
			{ icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/rizky-juniardi' },
			{ icon: 'mail', label: 'Email', href: 'mailto:work.rizkyjuniardi@gmail.com' }
		],
		links: [
			{ title: 'Profil GitHub', link: 'https://github.com/relvinarsenio' },
			{ title: 'Tentang Saya', link: '/about' }
		]
	}
};
