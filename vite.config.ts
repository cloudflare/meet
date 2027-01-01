import cloudflare from '@cloudflare/oxlint-config/vite-plus'
import path from 'node:path'
import { defineConfig } from 'vite-plus'

// Settings for `vp check`, `vp lint`, `vp fmt` and `vp test`. The app is built by Remix
// (`remix.config.js`), which does not read this file.
export default defineConfig({
	run: {
		tasks: {
			// `npm run build` runs this after `npm run clean`.
			'build:app': {
				command: 'remix build',
				cache: {
					env: ['NODE_ENV'],
					input: [
						{ auto: true },
						'!.cache/**',
						'!build/**',
						'!public/build/**',
					],
					output: ['build/**', 'public/build/**'],
				},
			},
		},
	},

	resolve: {
		alias: { '~': path.resolve(__dirname, './app') },
	},

	test: {
		exclude: ['**/e2e-tests/**', '**/node_modules/**'],
	},

	fmt: {
		printWidth: 80,
		useTabs: true,
		semi: false,
		singleQuote: true,
		trailingComma: 'es5',
		sortPackageJson: false,
		sortImports: {
			groups: [
				['builtin', 'external', 'internal', 'subpath'],
				['parent', 'sibling', 'index'],
			],
			newlinesBetween: false,
			partitionByNewline: true,
		},
		ignorePatterns: [
			'**/*.toml',
			'public/noise/noise-suppressor-worklet.min.js',
			'public/mockServiceWorker.js',
			'public/e2ee/wasm-pkg/',
			'rust-mls-worker/target/',
		],
	},

	lint: {
		extends: [cloudflare],
		env: cloudflare.env,
		jsPlugins: [
			'./oxlint-eslint-core.mjs',
			// The name `react` is taken by the built-in plugin.
			{ name: 'react-js', specifier: 'eslint-plugin-react' },
		],
		ignorePatterns: [
			...cloudflare.ignorePatterns,
			'.wrangler/**',
			'build/**',
			'public/build/**',
			'public/e2ee/**',
			'public/noise/**',
		],
		settings: { react: { version: '18.3' } },
		options: { typeAware: true, typeCheck: true },
		rules: {
			// This project writes `T[]`.
			'typescript/array-type': ['error', { default: 'array' }],

			// Style only.
			'eslint/curly': 'off',
			'eslint/no-promise-executor-return': 'off',
			'import/consistent-type-specifier-style': 'off',
			'quality/no-array-filter-map': 'off',
			'react/no-unescaped-entities': 'off',
			'unicorn/catch-error-name': 'off',
			'unicorn/numeric-separators-style': 'off',
			'unicorn/prefer-number-properties': 'off',

			// Needs `String#replaceAll`, which is not in the `lib` of this project.
			'unicorn/prefer-string-replace-all': 'off',

			// Radix components are used as namespaces, and DOM events and errors are told apart by class.
			'@nkzw/no-instanceof': 'off',
			'import/no-namespace': 'off',

			// WebRTC stats, worker messages and API responses are typed as `any`.
			'typescript/no-explicit-any': 'off',
			'typescript/no-non-null-assertion': 'off',
			'typescript/no-unsafe-argument': 'off',
			'typescript/no-unsafe-assignment': 'off',
			'typescript/no-unsafe-call': 'off',
			'typescript/no-unsafe-member-access': 'off',
			'typescript/no-unsafe-return': 'off',
			'typescript/no-unsafe-type-assertion': 'off',

			// Depends on the TypeScript version, and the linter uses a newer one than this project.
			'typescript/no-unnecessary-type-assertion': 'off',

			// Each finding needs a decision: await it, handle the rejection, or ignore it.
			// `no-floating-promises` is turned off in `overrides`.
			'typescript/no-misused-promises': 'off',

			// Existing components read refs while rendering and set state in effects on purpose.
			'react/refs': 'off',
			'react/set-state-in-effect': 'off',

			// `Button` is used to submit forms and passes `type` through.
			'react/button-has-type': 'off',

			// Rules this project already enforced that are not in the preset.
			'eslint/no-caller': 'error',
			'eslint/no-extend-native': 'error',
			'eslint/no-extra-label': 'error',
			'eslint/no-label-var': 'error',
			'eslint/no-labels': ['error', { allowLoop: true, allowSwitch: false }],
			'eslint/no-lone-blocks': 'error',
			'eslint/no-loop-func': 'error',
			'eslint/no-new-func': 'error',
			'eslint/no-script-url': 'error',
			'eslint/no-sequences': 'error',
			'eslint/no-template-curly-in-string': 'error',
			'eslint/no-unused-expressions': [
				'error',
				{
					allowShortCircuit: true,
					allowTaggedTemplates: true,
					allowTernary: true,
				},
			],
			'eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					caughtErrors: 'none',
					varsIgnorePattern: '^_',
				},
			],
			'eslint/no-use-before-define': [
				'error',
				{ classes: false, functions: false, typedefs: false, variables: false },
			],
			'eslint/no-useless-computed-key': 'error',
			'eslint/no-useless-concat': 'error',
			'eslint/no-useless-constructor': 'error',
			'eslint/prefer-spread': 'error',
			'import/first': 'error',
			'import/no-amd': 'error',
			'import/no-duplicates': ['error', { considerQueryString: false }],
			'import/no-webpack-loader-syntax': 'error',
			'jsx-a11y/anchor-has-content': [
				'error',
				{ components: ['Link', 'NavLink'] },
			],
			'jsx-a11y/anchor-is-valid': 'error',
			'jsx-a11y/aria-activedescendant-has-tabindex': 'error',
			'jsx-a11y/aria-props': 'error',
			'jsx-a11y/aria-proptypes': 'error',
			'jsx-a11y/aria-role': ['error', { ignoreNonDOM: true }],
			'jsx-a11y/aria-unsupported-elements': 'error',
			'jsx-a11y/iframe-has-title': 'error',
			'jsx-a11y/img-redundant-alt': 'error',
			'jsx-a11y/lang': 'error',
			'jsx-a11y/no-access-key': 'error',
			'jsx-a11y/no-redundant-roles': 'error',
			'jsx-a11y/role-has-required-aria-props': 'error',
			'jsx-a11y/role-supports-aria-props': 'error',
			'react/jsx-pascal-case': ['error', { allowAllCaps: true }],
			'react/style-prop-object': 'error',
			'typescript/adjacent-overload-signatures': 'error',
			'typescript/consistent-type-assertions': 'error',
			'typescript/no-this-alias': 'error',

			// The same, from ESLint, for rules that Oxlint does not have or that report less there.
			'eslint-core/no-dupe-args': 'error',
			'eslint-core/no-mixed-operators': [
				'error',
				{
					allowSamePrecedence: false,
					groups: [
						['&', '|', '^', '~', '<<', '>>', '>>>'],
						['==', '!=', '===', '!==', '>', '>=', '<', '<='],
						['&&', '||'],
						['in', 'instanceof'],
					],
				},
			],
			'eslint-core/no-new-object': 'error',
			'eslint-core/no-octal': 'error',
			'eslint-core/no-self-assign': 'error',
			'react-js/forbid-foreign-prop-types': [
				'error',
				{ allowInPropTypes: true },
			],
			'react-js/no-typos': 'error',
			// Oxlint has these, but misses nested components, `href={props.url}` and numbers.
			'react-js/display-name': 'error',
			'react-js/jsx-no-target-blank': 'error',
			'react-js/style-prop-object': 'error',
		},
		overrides: [
			{
				files: ['**/*.js'],
				rules: {
					// Newer than ES2015. `no-undef` used to report these, but Oxlint always defines them.
					'eslint/no-restricted-globals': [
						'error',
						'AggregateError',
						'Atomics',
						'BigInt',
						'BigInt64Array',
						'BigUint64Array',
						'FinalizationRegistry',
						'Float16Array',
						'Iterator',
						'SharedArrayBuffer',
						'WeakRef',
						'globalThis',
					],
					'eslint/no-unused-vars': [
						'error',
						{ argsIgnorePattern: '^_', caughtErrors: 'none' },
					],
				},
			},
			{
				// Generated by MSW, and starts with a plain `eslint-disable`.
				files: ['public/mockServiceWorker.js'],
				rules: { 'unicorn/no-abusive-eslint-disable': 'off' },
			},
			{
				// Routes may have unnamed default exports.
				files: ['app/routes/**/*.tsx', 'app/root.tsx'],
				rules: { 'react-js/display-name': 'off' },
			},
			{
				// The preset sets these in an override for TypeScript files.
				files: ['**/*.{ts,tsx,mts}'],
				rules: {
					'typescript/no-floating-promises': 'off',
					// Remix loaders and actions throw responses.
					'typescript/only-throw-error': [
						'error',
						{ allow: ['Response', 'TypedResponse'] },
					],
				},
			},
		],
	},
})
