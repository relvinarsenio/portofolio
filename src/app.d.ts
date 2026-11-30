/// <reference types="@sveltejs/enhanced-img" />
/// <reference types="@cloudflare/workers-types" />

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
namespace App {
	interface Platform {
		env: Env;
		ctx: ExecutionContext;
		caches: CacheStorage;
		cf?: IncomingRequestCfProperties;
	}

	// interface Error {}
	// interface Locals {}
	// interface PageData {}
	// interface PageState {}
}

declare module '*?enhanced&format=avif;jpg&quality=80&effort=2' {
	import type { Picture } from 'vite-imagetools';

	const value: Picture;
	export default value;
}
