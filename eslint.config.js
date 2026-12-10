import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
	// cloudfront-func.js is a deploy artifact: ES5 code copy-pasted into the
	// CloudFront console (see the README), not app code. Its
	// `handler` is the AWS entry point and is never called locally, so lint
	// would flag it as unused. Excluded to keep `eslint .` clean.
	{ ignores: ['build', '.svelte-kit', 'cloudfront-func.js'] },
	js.configs.recommended,
	...tseslint.configs.recommended,
	...svelte.configs['flat/recommended'],
	{
		// TypeScript inside <script lang="ts"> blocks
		files: ['**/*.svelte'],
		languageOptions: {
			parserOptions: {
				parser: tseslint.parser
			}
		}
	},
	{
		// The @typescript-eslint variant covers TS and Svelte-TS files; keep
		// the base rule for plain JS only (e.g. public/sw.js).
		files: ['**/*.ts', '**/*.svelte'],
		rules: {
			'no-unused-vars': 'off'
		}
	},
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node
			}
		}
	},
	{
		// The base no-unused-vars misreports on TS syntax (it flags type
		// parameters and interface names), so plain JS files use it directly
		// and TS/Svelte-TS files rely on the @typescript-eslint variant.
		files: ['**/*.js'],
		rules: {
			'no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
			]
		}
	},
	{
		rules: {
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
			],
			// Unused svelte-ignore comments are harmless, so this rule stays off.
			'svelte/no-unused-svelte-ignore': 'off',
			// Every {@html} use renders trusted, developer-authored content
			// (scenario email mockups, JSON-LD), never user input.
			'svelte/no-at-html-tags': 'off'
		}
	},
	prettier
);
