# require-stash <sup>[![Version Badge][npm-version-svg]][package-url]</sup>

[![github actions][actions-image]][actions-url]
[![coverage][codecov-image]][codecov-url]
[![License][license-image]][license-url]
[![Downloads][downloads-image]][downloads-url]

[![npm badge][npm-badge-png]][package-url]

Evict a module from `require.cache` so the next `require` re-evaluates it fresh — and get back a `restore` function that puts the original cached module back exactly as it was.

It's the eager, restorable counterpart to deleting a `require.cache` entry by hand: useful in tests that need to load a module under a mutated environment (a swapped global, a deleted intrinsic) and then leave the cache exactly as they found it.

## Example

```js
var requireStash = require('require-stash');
var assert = require('assert');

var before = require('resolve');

var restore = requireStash(__dirname, 'resolve'); // evicted from require.cache
assert.notEqual(require('resolve'), before); // re-evaluated: a fresh instance

restore();
assert.equal(require('resolve'), before); // the original is back in the cache
```

In a [tape](https://npmjs.com/package/tape) test, register the returned `restore` as the teardown, then `require` normally to observe the module under a mutation — e.g. `t.teardown(requireStash(__dirname, '../'))` evicts `../` immediately and puts the original back when the test ends, while `var underTest = require('../')` in the body re-evaluates it under whatever global state the test has set up.

`id` may be relative (`'../'`) or a bare specifier (`'get-intrinsic'`); it's resolved from `dirname`.

[package-url]: https://npmjs.org/package/require-stash
[npm-version-svg]: https://versionbadg.es/ljharb/require-stash.svg
[npm-badge-png]: https://nodei.co/npm/require-stash.png?downloads=true&stars=true
[license-image]: https://img.shields.io/npm/l/require-stash.svg
[license-url]: LICENSE
[downloads-image]: https://img.shields.io/npm/dm/require-stash.svg
[downloads-url]: https://npm-stat.com/charts.html?package=require-stash
[codecov-image]: https://codecov.io/gh/ljharb/require-stash/branch/main/graphs/badge.svg
[codecov-url]: https://app.codecov.io/gh/ljharb/require-stash/
[actions-image]: https://img.shields.io/github/check-runs/ljharb/require-stash/main
[actions-url]: https://github.com/ljharb/require-stash/actions
