import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseScript, pronounce } from '../skills/explainer-video-hyperframes/scripts/voiceover.mjs';
import { align, group } from '../skills/explainer-video-hyperframes/scripts/captions.mjs';

const script = name => fileURLToPath(new URL(`../skills/explainer-video-hyperframes/scripts/${name}.mjs`, import.meta.url));

function setup(t) {
  const dir = mkdtempSync(join(tmpdir(), 'explainer-voiceover-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const put = (file, data) => writeFileSync(join(dir, file), typeof data === 'string' ? data : JSON.stringify(data));
  // A stand-in for VoiceStudio: the "audio" is the text it was asked to speak.
  put('fake', `#!${process.execPath}
const fs = require('fs'), a = process.argv, v = n => a[a.indexOf(n) + 1];
if (a.includes('engines')) { console.log(fs.readFileSync('engines', 'utf8')); process.exit(0); }
if (a.includes('--engine')) fs.appendFileSync('engine-calls', v('--engine') + '\\n');
if (fs.existsSync('fail')) { fs.writeFileSync(v('-o'), 'half'); console.error('not running'); process.exit(1); }
fs.appendFileSync('calls', v('--voice') + '|' + fs.readFileSync(v('--text-file'), 'utf8') + '\\n');
fs.copyFileSync(v('--text-file'), v('-o'));`);
  chmodSync(join(dir, 'fake'), 0o755);
  const profile = { engine: 'voicestudio', voice: 'Test', language: 'nl', seed: 7 };
  put('voice.json', { language: 'nl', draft: profile, final: profile });
  put('pronunciation.json', { HBO: 'haa-bee-oo' });
  put('SCRIPT.md', '# Film\n\nHet HBO opent.\n\n<!-- passage: slot -->\n## Slot\n\nTot ziens.\n');
  const run = (name, args, ok = true) => {
    const r = spawnSync(process.execPath, [script(name), ...args], { cwd: dir, encoding: 'utf8', env: { ...process.env, VOICESTUDIO_CLI: join(dir, 'fake') } });
    assert.equal(r.status, ok ? 0 : 1, r.stderr);
    return ok ? JSON.parse(r.stdout) : r.stderr;
  };
  const calls = () => (existsSync(join(dir, 'calls')) ? readFileSync(join(dir, 'calls'), 'utf8').trim().split('\n') : []);
  return { dir, put, calls, vo: (...a) => run('voiceover', a), voFails: (...a) => run('voiceover', a, false), cap: (...a) => run('captions', a), capFails: (...a) => run('captions', a, false) };
}

test('only paragraphs are spoken, one take unless marked', () => {
  const md = '---\ntitle: x\n---\n# Kop\n\nEen **vette** zin\nloopt door.\n\n> regie\n\n<!-- noot -->\n## Scene 2\n\nTweede snake_case *zin*.\n';
  assert.deepEqual(parseScript(md), [{ id: 'narrator', text: 'Een vette zin loopt door.\n\nTweede snake_case zin.' }]);
  assert.throws(() => parseScript('# Kop\n'));
  assert.throws(() => parseScript('<!-- passage: a -->\nx\n<!-- passage: a -->\ny'));
  assert.throws(() => parseScript('<!-- passage: ../a -->\nx'));
});

test('pronunciation: whole words, longest first, once, per engine', () => {
  const list = { HBO: 'haa-bee-oo', 'HBO-loket': 'loket', loket: 'FOUT', Zuyd: { voicestudio: 'Zuid', default: 'zuit' }, é: 'X' };
  assert.equal(pronounce('HBO, HBOs, HBO-loket, Zuyd, café', list, 'voicestudio'), 'haa-bee-oo, HBOs, loket, Zuid, café');
  assert.equal(pronounce('Zuyd', list, 'say'), 'zuit');
});

test('only changed passages are spoken again and earlier takes return', t => {
  const { put, calls, vo } = setup(t);
  assert.deepEqual(vo('plan').passages.map(p => p.status), ['to make', 'to make']);
  assert.deepEqual(vo('make').map(p => p.status), ['made', 'made']);
  assert.equal(calls()[0], 'Test|Het haa-bee-oo opent.');
  assert.deepEqual(vo('make', '--take', 'final').map(p => p.status), ['unchanged', 'unchanged']);
  put('pronunciation.json', { HBO: 'hbo' });
  assert.deepEqual(vo('make').map(p => p.status), ['made', 'unchanged']);
  put('pronunciation.json', { HBO: 'haa-bee-oo' });
  assert.deepEqual(vo('make').map(p => p.status), ['unchanged', 'unchanged']);
  const before = vo('request').lines[1].audio;
  assert.deepEqual(vo('make', '--redo', 'slot').map(p => p.status), ['unchanged', 'made']);
  assert.notEqual(vo('request').lines[1].audio, before);
  assert.equal(calls().length, 4);
});

test('a fast draft model and the full final model make separate takes', t => {
  const { dir, put, vo, voFails } = setup(t);
  const profile = { engine: 'voicestudio', voice: 'Test', language: 'nl' };
  put('voice.json', { draft: { ...profile, speech_model: 'mlx-audio/voxcpm2' }, final: { ...profile, speech_model: 'voxcpm2' } });
  put('SCRIPT.md', 'Hallo.');
  const engines = active => put('engines', { tts: { backends: [{ id: 'voxcpm2', available: true }, { id: 'mlx-audio', available: true, active_model_id: active }] } });
  engines('kokoro');
  assert.match(voFails('make'), /not ready.*"kokoro"/);
  engines('voxcpm2');
  assert.deepEqual(vo('make').map(p => p.status), ['made']);
  assert.deepEqual(vo('make', '--take', 'final').map(p => p.status), ['made']);
  assert.equal(readFileSync(join(dir, 'engine-calls'), 'utf8'), 'mlx-audio\nvoxcpm2\n');
});

test('a failed take is not registered and leaves no partial file', t => {
  const { dir, put, vo, voFails } = setup(t);
  put('fail', '');
  assert.match(voFails('make'), /not running/);
  assert.match(voFails('request'), /No current take/);
  assert.equal(vo('plan').passages[0].status, 'to make');
  assert.equal(spawnSync('ls', [join(dir, 'assets/vo')], { encoding: 'utf8' }).stdout, '');
});

test('paid engines are never called; their takes are imported', t => {
  const { dir, put, calls, vo, voFails } = setup(t);
  put('voice.json', { draft: { engine: 'elevenlabs', voice_id: 'x' } });
  put('SCRIPT.md', 'In 2027 opent het HBO.');
  assert.deepEqual(vo('plan').passages[0].check, ['2027']);
  assert.match(voFails('make'), /import/);
  mkdirSync(join(dir, 'assets/vo'), { recursive: true });
  put('assets/vo/master.mp3', 'audio');
  voFails('import', 'narrator', script('voiceover'));
  vo('import', 'narrator', 'assets/vo/master.mp3');
  assert.deepEqual(vo('request').lines, [{ id: 'narrator', audio: 'assets/vo/master.mp3' }]);
  assert.equal(calls().length, 0);
});

test('captions keep the written words on the spoken times', () => {
  const heard = ['Het', 'haa', 'bee', 'oo', 'opent'].map((text, i) => ({ text, start: i, end: i + 1 }));
  const { words, matched } = align(['Het', 'HBO', 'opent.'], heard);
  assert.deepEqual(words, [{ text: 'Het', start: 0, end: 1 }, { text: 'HBO', start: 1, end: 4 }, { text: 'opent.', start: 4, end: 5 }]);
  assert.equal(matched, 2 / 3);
  const many = Array.from({ length: 60 }, (_, i) => ({ text: 'woorden', start: i * 0.3, end: i * 0.3 + 0.3 }));
  const cues = group(many);
  assert.equal(cues.flatMap(c => c.text.split(/\s/)).length, 60);
  cues.forEach((c, i) => {
    assert.ok(c.text.split('\n').every(line => line.length <= 45) && c.end > c.start);
    if (i) assert.ok(c.start >= cues[i - 1].end);
  });
});

test('caption files use timeline starts, and mux adds a switchable track', t => {
  const { dir, put, cap, capFails } = setup(t);
  put('meta.json', { voices: [
    { id: 'narrator', words: [{ text: 'Het', start: 0, end: 0.3 }, { text: 'haa-bee-oo', start: 0.3, end: 1 }, { text: 'opent', start: 1, end: 1.5 }] },
    { id: 'slot', words: [{ text: 'Tot', start: 0, end: 0.4 }, { text: 'ziens', start: 0.4, end: 1 }] }] });
  assert.match(capFails('write', 'meta.json', 'film'), /--at narrator/);
  cap('write', 'meta.json', 'film', '--at', 'narrator=0.5', '--at', 'slot=62');
  assert.equal(readFileSync(join(dir, 'film.srt'), 'utf8'), '1\n00:00:00,500 --> 00:00:02,000\nHet HBO opent.\n\n2\n00:01:02,000 --> 00:01:03,200\nTot ziens.\n');
  assert.match(readFileSync(join(dir, 'film.vtt'), 'utf8'), /^WEBVTT\n\n00:00:00\.500 --> /);
  if (spawnSync('ffmpeg', ['-version']).error) return t.diagnostic('ffmpeg missing, mux not tested');
  const made = spawnSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'color=s=64x64:d=70:r=1', '-f', 'lavfi', '-i', 'anullsrc', '-shortest', '-pix_fmt', 'yuv420p', 'raw.mp4'], { cwd: dir, encoding: 'utf8' });
  assert.equal(made.status, 0, made.stderr);
  cap('mux', 'raw.mp4', 'film.srt', 'film.mp4', '--lang', 'nl');
  const probe = spawnSync('ffprobe', ['-v', 'error', '-of', 'json', '-show_streams', 'film.mp4'], { cwd: dir, encoding: 'utf8' });
  const streams = JSON.parse(probe.stdout).streams;
  assert.deepEqual(streams.map(s => s.codec_type).sort(), ['audio', 'subtitle', 'video']);
  const sub = streams.find(s => s.codec_type === 'subtitle');
  assert.deepEqual([sub.codec_name, sub.tags.language, sub.disposition.default], ['mov_text', 'nld', 1]);
  capFails('mux', 'raw.mp4', 'film.srt', 'film.mp4');
});
