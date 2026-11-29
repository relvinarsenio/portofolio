import type { ToolGroup } from '$lib/types';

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
				name: 'Bash Shell',
				description: 'Otomasi & Scripting Linux',
				href: 'https://www.gnu.org/software/bash/',
				icon: 'bash'
			},
			{
				name: 'Git',
				description: 'Version Control System',
				href: 'https://git-scm.com',
				icon: 'git'
			}
		]
	},
	{
		title: 'Framework & Utilitas',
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
			},
			{
				name: 'CMake',
				description: 'Build system untuk C/C++',
				href: 'https://cmake.org',
				icon: 'cmake'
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
				name: 'Virtual Environment',
				description: 'Virtualisasi & Isolasi Server',
				href: 'https://github.com/relvinarsenio',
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
				href: 'https://github.com/relvinarsenio',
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
