const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..');
const modules = Promise.all([
  import('../src/renderers/motion-themes.js'), import('../src/renderers/motion-particles.js'),
  import('../src/domain/lyric-appearance.mjs'), import('@vysmo/text')
]);

test('every motion theme and picker entry names a real @vysmo/text preset', async () => {
  const [{ THEMES, ENTER_PRESETS, KINETIC_PAIRS }, , , vysmo] = await modules;
  const catalog = new Set(vysmo.listPresets());
  const names = [...ENTER_PRESETS, ...KINETIC_PAIRS.flat()];
  for (const theme of Object.values(THEMES)) names.push(...[theme.enter, theme.exit].filter(Boolean));
  for (const name of names) assert(catalog.has(name), `${name} is missing from the preset catalog`);
});

test('motion themes only use known layouts, highlights and particle types', async () => {
  const [{ THEMES }, { PARTICLE_TYPES }] = await modules;
  const particles = new Set(['none', ...PARTICLE_TYPES]);
  for (const [name, theme] of Object.entries(THEMES)) {
    assert(['single', 'ktv', 'vertical', 'flow'].includes(theme.layout), name);
    assert(['sweep', 'glow', 'bounce', 'lift', 'pulse', 'fire'].includes(theme.highlight), name);
    assert(particles.has(theme.particles), name);
    assert.match(theme.palette.text, /^#[0-9a-f]{6}$/i, name);
  }
});

test('client, server and OBS page agree on motion effects and particle names', async () => {
  const [{ MOTION_EFFECTS: rendererEffects }, { PARTICLE_TYPES }, appearance] = await modules;
  assert.deepEqual([...appearance.MOTION_EFFECTS], [...rendererEffects]);
  for (const effect of rendererEffects) assert(appearance.LYRIC_EFFECTS.includes(effect), effect);
  assert.deepEqual([...appearance.MOTION_PARTICLES], ['auto', 'none', ...PARTICLE_TYPES]);
  const constants = fs.readFileSync(path.join(root, 'server/constants.py'), 'utf8');
  const serverMotion = /"motion-" \+ name for name in "([^"]+)"\.split\(\)/.exec(constants)[1].split(' ').map(name => 'motion-' + name);
  assert.deepEqual(serverMotion, [...rendererEffects]);
  const serverParticles = /MOTION_PARTICLES = set\("([^"]+)"/.exec(constants)[1].split(' ');
  assert.deepEqual(serverParticles, ['auto', 'none', ...PARTICLE_TYPES]);
});

test('lyric style normalisation keeps motion fields inside their limits', async () => {
  const [, , { normalizeLyricStyle, LYRIC_STYLE_FIELDS }] = await modules;
  assert(['lmpart', 'lmenter', 'lmdens'].every(field => LYRIC_STYLE_FIELDS.includes(field)));
  const clean = normalizeLyricStyle({ lmpart: 'lasers', lmenter: 'javascript:alert(1)', lmdens: '900' });
  assert.notEqual(clean.lmpart, 'lasers');
  assert.equal(clean.lmenter, 'auto');
  assert(Number(clean.lmdens) <= 300);
});

test('the standalone motion bundle exposes the renderer API and credits its MIT dependency', () => {
  const bundle = fs.readFileSync(path.join(root, 'outputs/manokara-motion.js'), 'utf8');
  assert.match(bundle.slice(0, 400), /@vysmo\/text/);
  assert(bundle.includes('ManokaraMotion'));
  assert(fs.existsSync(path.join(root, 'outputs/VYSMO-LICENSE.txt')));
  const page = fs.readFileSync(path.join(root, 'outputs/manokara-lyrics-view.html'), 'utf8');
  assert(page.includes('manokara-motion.js') && page.includes('manokara-motion.css'));
});

test('the effect gallery lists every lyric effect once and each has a captured thumbnail', async () => {
  const [, , appearance] = await modules;
  const source = fs.readFileSync(path.join(root, 'src/features/obs-output/EffectGallery.jsx'), 'utf8');
  const groups = source.slice(source.indexOf('export const EFFECT_GROUPS'), source.indexOf('const FILTERS'));
  const listed = [...groups.matchAll(/\['([a-z0-9-]+)', '[^']+'\]/g)].map(match => match[1]);
  assert.deepEqual([...listed].sort(), [...appearance.LYRIC_EFFECTS].sort());
  assert.equal(new Set(listed).size, listed.length);
  for (const effect of listed) {
    const file = path.join(root, 'outputs/effect-thumbs', effect + '.webp');
    assert(fs.existsSync(file), `${effect} has no thumbnail`);
    const head = fs.readFileSync(file).subarray(0, 12).toString('latin1');
    assert(head.startsWith('RIFF') && head.endsWith('WEBP'), `${effect} thumbnail is not WebP`);
  }
});
