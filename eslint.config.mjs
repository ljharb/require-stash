import ljharb from '@ljharb/eslint-config/flat';

export default [
	...ljharb,
	{
		rules: {
			'id-length': 'off',
		},
	},
	{
		files: ['test/**'],
		rules: {
			'global-require': 'off',
			'max-lines-per-function': 'off',
			'no-extra-parens': 'off',
		},
	},
];
