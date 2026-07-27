import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { Phone } from '../dist/index.js';

const require = createRequire(import.meta.url);

const renderPhone = (props = {}) =>
	renderToStaticMarkup(
		React.createElement(
			Phone,
			{ shadow: false, ...props },
			React.createElement('div', { className: 'h-full w-full' }, 'screen'),
		),
	);

test('Phone renders the current black frame by default', () => {
	const html = renderPhone();
	const explicitBlackHtml = renderPhone({ color: 'black' });

	assert.match(html, /from-\[#292826\]/);
	assert.match(html, /via-\[#232220\]/);
	assert.doesNotMatch(html, /border-4 border-\[#F08437\]/);
	assert.doesNotMatch(html, /\[outline:2px_solid_#ED5700\]/);
	assert.doesNotMatch(html, /bg-\[#C46A44\]/);
	assert.match(html, />screen</);
	assert.equal(html, explicitBlackHtml);
});

test('Phone renders the Paper-derived orange frame treatment', () => {
	const html = renderPhone({ color: 'orange' });

	assert.match(html, /bg-black/);
	assert.match(html, /border-4 border-\[#F08437\]/);
	assert.match(html, /border-\[#CE4C1B\]/);
	assert.match(html, /\[outline:2px_solid_#ED5700\]/);
	assert.match(html, /bg-\[#C46A44\]/);
	assert.match(html, /bg-\[#7C7C7C\]\/30/);
	assert.doesNotMatch(html, /from-\[#FFF1E7\]/);
});

test('CommonJS build exports Phone', () => {
	const commonJsPackage = require('../dist/index.cjs');

	assert.equal(typeof commonJsPackage.Phone, 'function');
});
