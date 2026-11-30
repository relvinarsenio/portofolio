import photoProfile from '$lib/assets/photo-profile.jpeg?enhanced';
import bnspJnaImg from '$lib/assets/bnsp-jna.avif?enhanced&format=avif;jpg&quality=80&effort=2';
import lspTmjkImg from '$lib/assets/lsp-tmjk.png?enhanced';
import deptImg from '$lib/assets/teofl.avif?enhanced&format=avif;jpg&quality=80&effort=2';
import jutiBanner from '$lib/assets/publication-juti.svg';

export const images = {
	profile: {
		avatar: photoProfile
	},
	certificates: {
		'lsp-tmjk': lspTmjkImg,
		dept: deptImg,
		'bnsp-jna': bnspJnaImg
	},
	projects: {
		'juti-banner': jutiBanner
	}
} as const;

export type ImageGroup = keyof typeof images;
export type ImageId<Group extends ImageGroup> = keyof (typeof images)[Group] & string;
