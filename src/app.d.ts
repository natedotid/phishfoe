// See https://svelte.dev/docs/kit/types#app.d.ts
/// <reference types="vite/client" />
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface PrivateEnv {}
		// interface PublicEnv {}
	}

	/** Build-time env vars read via src/lib/config.ts. Merges with vite/client's ImportMetaEnv. */
	interface ImportMetaEnv {
		readonly VITE_FATHOM_SITE_ID?: string;
		readonly VITE_CONTACT_FORM_ENDPOINT?: string;
	}
}

export {};
