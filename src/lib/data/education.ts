import type { TimelineItem } from '$lib/types';

export const undergraduateEducation: TimelineItem = {
	title: 'Institut Informatika & Bisnis Darmajaya',
	role: 'Sarjana (S1) Teknik Informatika (IPK: 3.85)',
	date: 'September 2022 - November 2026',
	location: 'Labuhan Ratu, Bandar Lampung',
	description: [
		'Saya mempelajari administrasi server Linux, pemrograman sistem dengan C++, arsitektur jaringan komputer, dan keamanan sistem.'
	]
};

export const secondaryEducation: TimelineItem = {
	title: 'SMK Negeri 1 Gedong Tataan',
	role: 'Rekayasa Perangkat Lunak',
	date: 'Juni 2019 - Juni 2022',
	location: 'Pesawaran, Lampung',
	description: [
		'Saya mempelajari pemrograman dasar, logika algoritma, basis data, serta dasar-dasar jaringan komputer.'
	]
};

export const educationData: readonly TimelineItem[] = [undergraduateEducation, secondaryEducation];
