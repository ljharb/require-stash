'use strict';

var test = require('tape');

var requireStash = require('../');

test('stashes and restores a cached module', function (t) {
	var resolved = require.resolve('./fixtures/mod');
	var original = require('./fixtures/mod');
	t.equal(require('./fixtures/mod'), original, 'cached: same instance on re-require');

	var restore = requireStash(__dirname, './fixtures/mod');
	t.notOk(require.cache[resolved], 'evicted from require.cache');

	var fresh = require('./fixtures/mod');
	t.notEqual(fresh, original, 're-required after eviction is a fresh instance');

	restore();
	var restored = require.cache[resolved];
	t.equal(restored && restored.exports, original, 'restore puts the original module back');
	t.equal(require('./fixtures/mod'), original, 'require returns the original again');

	t.end();
});

test('a module that was never loaded stays absent after restore', function (t) {
	var resolved = require.resolve('./fixtures/unloaded');
	delete require.cache[resolved];
	t.notOk(require.cache[resolved], 'absent to begin with');

	var restore = requireStash(__dirname, './fixtures/unloaded');
	t.notOk(require.cache[resolved], 'still absent after stash');

	require('./fixtures/unloaded');
	t.ok(require.cache[resolved], 'loaded in between');

	restore();
	t.notOk(require.cache[resolved], 'restore re-removes it, since it was never loaded');

	t.end();
});

test('resolves bare specifiers', function (t) {
	var resolved = require.resolve('resolve');
	var original = require('resolve');

	var restore = requireStash(__dirname, 'resolve');
	t.notOk(require.cache[resolved], 'bare dependency evicted');

	restore();
	t.equal(require('resolve'), original, 'bare dependency restored');

	t.end();
});
