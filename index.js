'use strict';

var resolve = require('resolve');

/**
 * @param {string} dirname
 * @param {string} id
 * @returns {() => void}
 */
module.exports = function requireStash(dirname, id) {
	var resolved = resolve.sync(id, { basedir: dirname });

	var saved = require.cache[resolved];
	delete require.cache[resolved];

	return function restore() {
		if (saved) {
			require.cache[resolved] = saved;
		} else {
			delete require.cache[resolved];
		}
	};
};
