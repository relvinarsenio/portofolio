import type { CertificateItem } from '$lib/types';
import bnspJnaImg from '$lib/assets/bnsp-jna.avif?enhanced&format=avif;jpg&quality=80&effort=2';
import lspTmjkImg from '$lib/assets/lsp-tmjk.png?enhanced';
import deptImg from '$lib/assets/teofl.avif?enhanced&format=avif;jpg&quality=80&effort=2';

export const networkTechnicianCertificate: CertificateItem = {
	title: 'Teknisi Madya Jaringan Komputer',
	issuer: 'LSP IIB Darmajaya',
	date: '2026',
	icon: 'certificate',
	credentialId: 'LSP-DJ/0016/08/2026',
	image: lspTmjkImg,
	description:
		'Sertifikasi kompetensi ini mencakup administrasi serta konfigurasi perangkat routing dan switching pada infrastruktur jaringan komputer.'
};

export const englishProficiencyCertificate: CertificateItem = {
	title: 'Darmajaya English Proficiency Test (TOEFL)',
	issuer: 'Darmajaya Language Center',
	date: '1 Juli 2026',
	icon: 'certificate',
	credentialId: 'DLC-2026-000018',
	image: deptImg,
	description:
		'Skor total 460 (Listening 510, Structure & Written Expression 380, Reading 490). Berlaku hingga 1 Juli 2027.'
};

export const juniorNetworkAdministratorCertificate: CertificateItem = {
	title: 'BNSP Junior Network Administrator',
	issuer: 'BNSP melalui LSP BPPPTIK',
	date: '12 Agustus 2024',
	icon: 'certificate',
	credentialId: '61100 3513 4 0008063 2024',
	image: bnspJnaImg,
	description:
		'Pelatihan 67 jam oleh BPT Komdigi melalui program VSGA, Digital Talent Scholarship 2024. Materi mencakup pengalamatan jaringan, jaringan nirkabel, konfigurasi switch, dan routing.'
};

export const certificatesData: [CertificateItem, ...CertificateItem[]] = [
	networkTechnicianCertificate,
	englishProficiencyCertificate,
	juniorNetworkAdministratorCertificate
];
