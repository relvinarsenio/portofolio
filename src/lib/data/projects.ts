import type { ProjectItem, TimelineItem } from '$lib/types';

export const projectsData: readonly ProjectItem[] = [
	{
		title: 'Calyx — System Benchmarking & Diagnostic Tool',
		description:
			'Alternatif modern untuk bench.sh. CLI tool untuk benchmarking dan diagnostik sistem Linux berbasis C++23, pengukuran disk I/O asinkron (io_uring & O_DIRECT), serta latency/throughput server real-time.',
		href: 'https://calyx.pages.dev',
		github: 'https://github.com/relvinarsenio/calyx',
		category: 'Program',
		tags: ['C++23', 'Linux', 'io_uring', 'CLI', 'System'],
		featured: true,
		milestone: {
			year: '2026',
			icon: 'cpp',
			detail:
				'Membangun CLI benchmarking disk I/O io_uring dan pengujian latency/throughput jaringan server real-time.'
		},
		timeline: {
			role: 'Proyek Tugas Akhir',
			date: '2026',
			order: 1,
			highlights: [
				'Merancang dan membangun alat baris perintah berbasis C++23 untuk pengujian kinerja dan diagnosis sistem Linux, dengan laporan dalam 4 kelompok: CPU, OS, storage/memori, dan jaringan.',
				'Mengukur kinerja baca/tulis disk menggunakan io_uring dan opsi O_DIRECT.',
				'Menguji kecepatan unduh dan unggah, latensi, serta kehilangan paket pada 7 node Speedtest; menyediakan binary statis sekitar 3 MB untuk arsitektur x86_64 dan ARM64.'
			]
		}
	},
	{
		title: 'whereis for Windows — Native File Lookup Utility',
		description:
			'Port Windows dari utilitas whereis berbasis C++23 menggunakan Win32 API. Mencari executable, file manual, dan direktori source melalui PATH, PATHEXT, serta Registry App Paths. Dilengkapi preset CMake dan test suite CTest.',
		href: 'https://github.com/relvinarsenio/whereis-windows',
		github: 'https://github.com/relvinarsenio/whereis-windows',
		category: 'Program',
		tags: ['C++23', 'Windows', 'Win32 API', 'CMake', 'CTest', 'CLI'],
		timeline: {
			role: 'Windows Application Development',
			date: '2026',
			order: 2,
			highlights: [
				'Mengembangkan versi Windows dari utilitas whereis menggunakan C++23 dan Win32 API untuk mencari berkas executable, berkas panduan, serta direktori kode sumber dalam 3 kategori pencarian.',
				'Pencarian menggunakan PATH, PATHEXT, dan Registry App Paths.',
				'Menyiapkan 60 test case GoogleTest dalam pengujian unit, acceptance, dan Unicode untuk opsi baris perintah, pencarian berkas, jalur berisi spasi, serta penanganan Unicode.'
			]
		}
	},
	{
		title: 'Publikasi: Linux Asynchronous I/O Benchmarking',
		description:
			'Publikasi ilmiah pada Jurnal JUTI (Vol. 24, Issue 2, hlm. 286-307) berjudul "Evaluating deterministic asynchronous disk benchmarking using the Linux asynchronous I/O".',
		href: 'https://juti.if.its.ac.id/index.php/juti/article/view/1539',
		category: 'Publikasi',
		tags: ['JUTI Journal', 'Research Paper', 'SINTA 3', 'io_uring'],
		imageId: 'juti-banner',
		featured: true,
		publication: {
			authors: ['Rahmalia Syahputri', 'Rizky Juniardi'],
			title:
				'Evaluating deterministic asynchronous disk benchmarking using the Linux asynchronous I/O',
			journal: 'JUTI: Jurnal Ilmiah Teknologi Informasi',
			doi: '10.12962/j24068535.v24i2.a1539',
			published: '2026',
			volume: '24',
			issue: '2',
			pages: '286–307'
		},
		milestone: {
			year: '2026',
			icon: 'document',
			detail: 'Mempublikasikan riset ilmiah pada Jurnal JUTI (Vol. 24, Issue 2).'
		}
	},
	{
		title: 'SecureChat Pro — RSA & Digital Forensics Demo',
		description:
			'Aplikasi Android untuk demonstrasi chat dengan enkripsi RSA 512-bit dan simulasi pengiriman plaintext ke server uji untuk analisis forensik digital.',
		href: 'https://github.com/relvinarsenio/SecureChatPro',
		github: 'https://github.com/relvinarsenio/SecureChatPro',
		category: 'Program',
		tags: ['Android', 'Kotlin', 'RSA Encryption', 'Digital Forensics Demo'],
		timeline: {
			role: 'Mobile & Digital Forensic Project',
			date: '2025 - 2026',
			order: 3,
			highlights: [
				'Mengembangkan aplikasi Android untuk demonstrasi percakapan dengan enkripsi RSA 512-bit.',
				'Menguji 2 skenario keamanan: pengiriman pesan normal dan simulasi eksfiltrasi plaintext ke server Flask.'
			]
		}
	},
	{
		title: 'dev-env — Localhost Development Dashboard',
		description:
			'Next-gen Localhost Dashboard dengan fitur auto-scan proyek, pemantauan statistik sistem real-time, dan zero dependencies. Dibangun dengan PHP 8 dan CSS Grid modern.',
		href: 'https://github.com/relvinarsenio/dev-env',
		github: 'https://github.com/relvinarsenio/dev-env',
		category: 'Program',
		tags: ['PHP 8', 'Dev Tools', 'Dashboard', 'CSS Grid'],
		timeline: {
			role: 'Backend & Linux Development',
			date: '2025',
			order: 4,
			highlights: [
				'Mengembangkan dasbor PHP untuk memantau 3 metrik resource Linux: CPU, RAM, dan penggunaan disk, serta konektivitas MySQL/MariaDB.',
				'Menambahkan deteksi otomatis direktori proyek serta 3 halaman kesalahan HTTP untuk status 403, 404, dan 50x pada Nginx.',
				'Mengintegrasikan dasbor dengan lingkungan Linux menggunakan PHP, Nginx, dan MySQL.'
			]
		}
	},
	{
		title: 'Internet Positif — Modern Block Page Simulation',
		description:
			'Rekreasi modern dan responsif untuk halaman blokir Internet Positif / Komdigi Trust+ berbasis Svelte 5, Tailwind CSS v4, dynamic domain detection, dan glassmorphism UI.',
		href: 'https://inetpositif.pages.dev/',
		github: 'https://github.com/relvinarsenio/inetpositif',
		category: 'Program',
		tags: ['Svelte 5', 'Tailwind CSS v4', 'Vite 7', 'Cloudflare Pages'],
		timeline: {
			role: 'Web Application Development',
			date: '2025',
			order: 5,
			highlights: [
				'Mengembangkan simulasi halaman blokir Internet Positif / Komdigi Trust+ menggunakan Svelte 5 dan Tailwind CSS v4.',
				'Menambahkan deteksi domain dinamis melalui parameter URL cf_site_uri dan menampilkan 6 kategori pelanggaran.',
				'Menggunakan Vite 7 untuk proses build dan Cloudflare Pages untuk penerapan, dengan 2 mode tampilan: terang dan gelap.'
			]
		}
	}
];

export const projectTimelineData: readonly TimelineItem[] = projectsData
	.filter(
		(
			project
		): project is ProjectItem & { readonly timeline: NonNullable<ProjectItem['timeline']> } =>
			Boolean(project.timeline)
	)
	.sort((left, right) => left.timeline.order - right.timeline.order)
	.map((project) => ({
		title: project.title,
		role: project.timeline.role,
		date: project.timeline.date,
		description: project.timeline.highlights
	}));
