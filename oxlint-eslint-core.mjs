// ESLint core rules that Oxlint does not have, or that report less there.
import { builtinRules } from 'eslint/use-at-your-own-risk'

const names = [
	'no-dupe-args', // Oxlint parses `.js` files without imports or exports as scripts.
	'no-mixed-operators',
	'no-new-object', // Oxlint only has `no-object-constructor`, which allows arguments.
	'no-octal', // Same as `no-dupe-args`.
	'no-self-assign', // Oxlint misses members in array patterns.
]

export default {
	meta: { name: 'eslint-core' },
	rules: Object.fromEntries(
		names.map((name) => [name, builtinRules.get(name)])
	),
}
