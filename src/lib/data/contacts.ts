import type { SocialLink, SpecialLinkItem } from '$lib/types';

const githubUsername = 'relvinarsenio';
const linkedinProfileUrl = 'https://www.linkedin.com/in/rizky-juniardi';
const emailAddress = 'work.rizkyjuniardi@gmail.com';

export const contactsData = {
	github: {
		name: 'GitHub',
		intro: 'Repositori & Proyek Open Source',
		href: `https://github.com/${githubUsername}`,
		avatar: `https://github.com/${githubUsername}.png`,
		icon: 'github'
	},
	linkedin: {
		name: 'LinkedIn',
		intro: 'Jejaring Profesional & Karir',
		href: linkedinProfileUrl,
		icon: 'linkedin'
	},
	email: {
		name: 'Email',
		intro: emailAddress,
		href: `mailto:${emailAddress}`,
		icon: 'mail'
	}
} satisfies Record<string, SpecialLinkItem & { icon: string }>;

export const specialLinksData: SpecialLinkItem[] = Object.values(contactsData);

export const socialLinksData: SocialLink[] = Object.values(contactsData).map(
	({ name, href, icon }) => ({ label: name, href, icon })
);
