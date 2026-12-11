import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';
import { resolveThemePreference, themeBootstrapScript, THEME_COLORS } from '../app/theme-preference.ts';
for (const saved of [null, 'light', 'dark', 'invalid']) {
 const expected = saved === 'dark' ? 'dark' : 'light';
 assert.equal(resolveThemePreference(saved), expected);
 const root = { dataset: {}, style: {} };
 let meta;
 runInNewContext(themeBootstrapScript, {
  localStorage: { getItem: () => saved },
  document: { documentElement: root, querySelector: () => ({setAttribute: (_, value) => meta = value}) },
 });
 assert.equal(root.dataset.theme, expected);
 assert.equal(root.style.colorScheme, expected);
 assert.equal(meta, THEME_COLORS[expected]);
}
const root = { dataset: {}, style: {} };
runInNewContext(themeBootstrapScript, {
 localStorage: { getItem: () => { throw new Error('Storage denied'); } },
 document: { documentElement: root, querySelector: () => null },
});
assert.equal(root.dataset.theme, 'light');
console.log('Theme bootstrap: saved dark/light, invalid preference and denied storage passed.');
