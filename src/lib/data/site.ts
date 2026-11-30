import type { SiteConfig } from '$lib/types';
import photoProfile from '$lib/assets/photo-profile.jpeg?enhanced';
import {
	juniorNetworkAdministratorCertificate,
	networkTechnicianCertificate
} from './certificates';
import { contactsData } from './contacts';
import { undergraduateEducation } from './education';

const jobTitle = 'System Administrator & C++ Developer';
const degree = undergraduateEducation.role.replace(/\s*\(IPK:[^)]+\)/, '');

export const siteConfig: SiteConfig = {
	title: 'Portofolio',
	author: 'Rizky Juniardi',
	jobTitle,
	description: jobTitle,
	location: 'Lampung, Indonesia',
	status: 'Menerima Peluang Kerja',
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
		links: [
			{ title: 'Profil GitHub', link: contactsData.github.href },
			{ title: 'Tentang Saya', link: '/about' }
		]
	}
};
