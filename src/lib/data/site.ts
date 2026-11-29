import type { SiteConfig } from '$lib/types';
import { certificatesData } from './certificates';
import photoProfile from '$lib/assets/photo-profile.jpeg?enhanced';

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
		'Saya berpengalaman mengelola sistem Linux dan server, termasuk lingkungan virtual dengan Hyper-V.',
		'Saya menggunakan C++ dan Git untuk mengembangkan perangkat lunak. Beberapa proyek saya berkaitan dengan system programming dan utilitas untuk Linux maupun Windows.',
		`Saya memegang sertifikasi ${certificatesData[0].title} dari ${certificatesData[0].issuer} (${certificatesData[0].date}). Minat saya juga mencakup administrasi sistem, jaringan komputer, dan pengembangan perangkat lunak.`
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
