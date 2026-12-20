import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const skill = join(root, 'skills/explainer-video');
const read = path => readFileSync(path, 'utf8');
const guide = read(join(skill, 'SKILL.md'));
const desktop = read(join(skill, 'references/desktop.md'));

test('Claude and Codex ship the same release without automatic HyperFrames plugin installation', () => {
  const versions = ['claude', 'codex'].map(host => {
    const manifest = JSON.parse(read(join(root, '.' + host + '-plugin/plugin.json')));
    assert.equal(manifest.name, 'explainer-video');
    assert.doesNotMatch(JSON.stringify(manifest.dependencies ?? []), /hyperframes/i);
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
    return manifest.version;
  });
  assert.equal(versions[0], versions[1]);
});

test('default installation, production and optional helpers contain no standalone launch commands', () => {
  const files = ['README.md', 'INSTALL.md'].map(name => join(root, name));
  for (const dir of ['references', 'scripts']) {
    files.push(...readdirSync(join(skill, dir)).filter(name => name !== 'standalone.md')
      .map(name => join(skill, dir, name)));
  }
  files.push(join(skill, 'SKILL.md'));
  for (const path of files) {
    assert.doesNotMatch(read(path), /\bnpx\b|\bnpm (?:run|exec|start)\b|plugin-cli\.mjs|\bhyperframes (?:init|doctor|telemetry|preview|open|check|snapshot|render|tts|capture|catalog|add)\b|plugin (?:marketplace add heygen-com\/hyperframes|(?:add|install) hyperframes@hyperframes)/, path);
  }
  assert.match(guide, /desktop app via local MCP/);
  assert.match(guide, /standalone\.md\) when the user explicitly chooses it/);
  assert.match(desktop, /Never install or start the CLI automatically/);
});

test('desktop workflow covers versioned edits, preview and asynchronous export', () => {
  for (const op of ['project_list', 'skill_read', 'project_open', 'project_create',
    'history_list', 'history_begin', 'file_read', 'file_write', 'history_end',
    'media_import', 'preview_frame', 'ui_navigate', 'render_start', 'render_wait']) {
    assert.ok(desktop.includes(' `' + op + '`'), op);
  }
  assert.match(desktop, /On conflict, re-read/);
  assert.match(desktop, /never replace a live project from a stale copy/i);
  assert.match(desktop, /wait timeout is not a failure/);
});

test('local Markdown references resolve from their own file', () => {
  for (const file of ['SKILL.md', ...readdirSync(join(skill, 'references')).map(f => 'references/' + f)]) {
    const path = join(skill, file);
    for (const [, target] of read(path).matchAll(/\]\((?!https?:)([^)#]+\.md)(?:#[^)]*)?\)/g)) {
      assert.ok(read(join(path, '..', target)).trim(), target);
    }
  }
});
