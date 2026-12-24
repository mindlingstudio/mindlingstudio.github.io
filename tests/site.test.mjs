// These use their own sample settings, so your edits can never make them fail.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { DESIGNS, ICONS, check, contrast, isSafeUrl, render } from '../src/core.mjs';

const sample = JSON.parse(await readFile(new URL('./sample.config.json', import.meta.url), 'utf8'));
const copy = (change = () => {}) => { const c = structuredClone(sample); change(c); return c; };
const css = { base: '', design: '' };

test('the sample settings are valid', () => assert.deepEqual(check(sample), []));

test('every design shows every visible link', () => {
  for (const design of Object.keys(DESIGNS)) {
    const html = render(copy((c) => { c.design = design; }), { css });
    assert.ok(html.includes(`design-${design}`));
    for (const l of sample.links) assert.ok(html.includes(l.url.replaceAll('&', '&#38;')), `${design}: ${l.label}`);
  }
});

test('hidden links stay off the page', () => {
  const html = render(copy((c) => { c.links[1].show = 'hidden'; }), { css });
  assert.ok(!html.includes(sample.links[1].url));
});

test('small icons have a readable name', () => {
  assert.match(render(copy((c) => { c.links[0].show = 'icon'; }), { css }), /aria-label="YouTube"/);
});

test('text cannot become code', () => {
  const html = render(copy((c) => { c.site.tagline = '<script>alert(1)</script>'; c.links[0].label = '"><img src=x>'; }), { css });
  assert.ok(!html.includes('<script>alert') && !html.includes('<img src=x>'));
});

test('unsafe addresses are refused', () => {
  for (const url of ['javascript:alert(1)', 'data:text/html,x', 'example.com', '']) assert.equal(isSafeUrl(url), false, url);
  for (const url of ['https://example.com', 'mailto:a@example.com']) assert.equal(isSafeUrl(url), true, url);
  assert.equal(check(copy((c) => { c.links[0].url = 'javascript:alert(1)'; })).length, 1);
});

test('mistakes are caught', () => {
  const wrong = {
    design: (c) => { c.design = 'other'; },
    color: (c) => { c.designs.face.text = 'red;}'; },
    icon: (c) => { c.links[0].icon = 'constructor'; },
    file: (c) => { c.images.profile = '../secret.png'; },
    image: (c) => { c.designs.house.background.type = 'image'; },
    font: (c) => { c.fonts.heading = 'https://example.com/font.woff2'; },
    missing: (c) => { delete c.designs.feelings; },
  };
  for (const [name, change] of Object.entries(wrong)) assert.ok(check(copy(change)).length > 0, name);
  assert.ok(check({}).length > 0);
});

test('movement can be turned off', () => {
  const html = render(copy((c) => { c.motion.enabled = false; }), { css });
  assert.match(html, /<body class="design-face "/);
});

test('icons and contrast', () => {
  for (const [name, svg] of Object.entries(ICONS)) assert.match(svg, /^<(path|g)/, name);
  assert.equal(Math.round(contrast('#000000', '#FFFFFF')), 21);
});
