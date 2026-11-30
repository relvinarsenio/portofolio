import type { ToolGroup } from '$lib/types';
import { contactsData } from './contacts';

export const toolsData: ToolGroup[] = [
	{
		title: 'Bahasa Pemrograman',
		tools: [
			{
				name: 'C++',
				description: 'System Programming & C++23',
				href: 'https://isocpp.org',
				icon: 'cpp'
			},
			{
				name: 'Kotlin',
				description: 'Pengembangan Aplikasi Android',
				href: 'https://kotlinlang.org',
				icon: 'kotlin'
			},
			{
				name: 'TypeScript',
				description: 'Pengembangan aplikasi web dengan tipe statis',
				href: 'https://www.typescriptlang.org',
				icon: 'typescript'
			},
			{
				name: 'PHP',
				description: 'Pengembangan backend dengan PHP 8',
				href: 'https://www.php.net',
				icon: 'logos:php'
			}
		]
	},
	{
		title: 'Framework',
		tools: [
			{
				name: 'Svelte',
				description: 'Pengembangan antarmuka web',
				href: 'https://svelte.dev',
				icon: 'svelte'
			},
			{
				name: 'Tailwind CSS',
				description: 'Framework CSS utility-first',
				href: 'https://tailwindcss.com',
				icon: 'tailwind css'
			}
		]
	},
	{
		title: 'Development Tools',
		tools: [
			{
				name: 'Git',
				description: 'Version control system',
				href: 'https://git-scm.com',
				icon: 'git'
			},
			{
				name: 'CMake',
				description: 'Build system untuk C/C++',
				href: 'https://cmake.org',
				icon: 'cmake'
			},
			{
				name: 'Bash Shell',
				description: 'Otomasi & Scripting Linux',
				href: 'https://www.gnu.org/software/bash/',
				icon: 'bash'
			}
		]
	},
	{
		title: 'Sistem & Infrastruktur',
		tools: [
			{
				name: 'Linux',
				description: 'Administrasi Server & Kernel I/O',
				href: 'https://kernel.org',
				icon: 'linux'
			},
			{
				name: 'Windows',
				description: 'Sistem Operasi Windows',
				href: 'https://www.microsoft.com/windows',
				icon: 'windows'
			},
			{
				name: 'Hyper-V',
				description: 'Virtualisasi server dan mesin virtual Windows',
				href: 'https://learn.microsoft.com/windows-server/virtualization/hyper-v/hyper-v-technology-overview',
				icon: 'server'
			},
			{
				name: 'Nginx',
				description: 'Web server & reverse proxy',
				href: 'https://nginx.org',
				icon: 'nginx'
			},
			{
				name: 'Networking',
				description: 'Administrasi Jaringan & Routing',
				href: contactsData.github.href,
				icon: 'network'
			},
			{
				name: 'Visual Studio',
				description: 'C++ Development & MSVC Toolchain',
				href: 'https://visualstudio.microsoft.com',
				icon: 'devicon:visualstudio'
			}
		]
	}
];
