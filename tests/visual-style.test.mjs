import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../skills/explainer-video-hyperframes/scripts/visual-style.mjs', import.meta.url));
const style = {
  name: 'Paper and ink',
  illustration: 'Layered cutouts with hand-drawn details',
  motion: 'Match cuts on the moving page',
  reuse: 'compare',
};

function setup(t) {
  const home = mkdtempSync(join(tmpdir(), 'explainer-visual-style-'));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const kits = join(home, 'brand-kits');
  for (const name of ['one', 'two']) {
    mkdirSync(join(kits, name), { recursive: true });
    writeFileSync(join(kits, name, 'DESIGN.md'), 'Original design');
  }
  function run(action, name, data, ok = true) {
    const result = spawnSync(process.execPath, [cli, action, name], {
      env: { ...process.env, EXPLAINER_VIDEO_HOME: home },
      input: JSON.stringify(data) ?? '',
      encoding: 'utf8',
    });
    assert.equal(result.status, ok ? 0 : 1, result.stderr);
    if (ok) return JSON.parse(result.stdout);
  }
  return { kits, run, file: join(kits, 'one', 'visual-style.json') };
}

test('existing kits without a preference are read without writes', t => {
  const { kits, run } = setup(t);
  assert.equal(run('read', 'one'), null);
  assert.deepEqual(readdirSync(join(kits, 'one')), ['DESIGN.md']);
});

test('round trip a comparison option for one brand, preserving its design', t => {
  const { kits, run } = setup(t);
  assert.deepEqual(run('save', 'one', style), style);
  assert.deepEqual(run('read', 'one'), style);
  assert.equal(run('read', 'two'), null);
  assert.equal(readFileSync(join(kits, 'one', 'DESIGN.md'), 'utf8'), 'Original design');
});

test('only explicit replacement changes a saved choice to a default', t => {
  const { run } = setup(t);
  const updated = { ...style, reuse: 'default' };
  run('replace', 'one', updated, false);
  run('save', 'one', style);
  run('save', 'one', updated, false);
  assert.deepEqual(run('read', 'one'), style);
  run('replace', 'one', updated);
  assert.deepEqual(run('read', 'one'), updated);
});

test('malformed, incomplete and extra fields never replace a preference', t => {
  const { run, file } = setup(t);
  run('save', 'one', style);
  for (const bad of [null, {}, { ...style, reuse: 'always' }, { ...style, motion: ' ' }, { ...style, script: 'private' }]) {
    run('replace', 'one', bad, false);
    assert.deepEqual(run('read', 'one'), style);
  }
  writeFileSync(file, '{');
  run('read', 'one', undefined, false);
  run('replace', 'one', style, false);
  assert.equal(readFileSync(file, 'utf8'), '{');
});

test('reject paths, nonexistent kits and links into another kit', t => {
  const { kits, run, file } = setup(t);
  for (const name of ['..', '../one', 'two/../one', 'missing', '']) run('save', name, style, false);
  symlinkSync(join(kits, 'two'), join(kits, 'alias'), 'dir');
  run('save', 'alias', style, false);
  symlinkSync(join(kits, 'two', 'DESIGN.md'), file);
  run('replace', 'one', style, false);
  assert.equal(readFileSync(file, 'utf8'), 'Original design');
});
