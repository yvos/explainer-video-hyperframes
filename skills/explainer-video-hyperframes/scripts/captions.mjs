// Switchable captions: .srt and .vtt in the written spelling of SCRIPT.md, and a subtitle track in the MP4.
import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { parseScript } from './voiceover.mjs';

const USAGE = `Usage (in the project root):
  captions.mjs write <audio_meta.json> <output base name> [--at <passage>=<seconds> ...]
  captions.mjs mux   <film.mp4> <captions.srt> <output.mp4> [--lang nl]`;
const MAX = 84; // two lines of 42 characters
const LANGS = { nl: 'nld', en: 'eng', de: 'deu', fr: 'fra', es: 'spa', it: 'ita', pt: 'por', pl: 'pol', tr: 'tur', ar: 'ara', uk: 'ukr' };
const norm = word => word.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]/gu, '');

/** Gives every written word the time of its spoken word. Words the transcript spells differently share the gap. */
export function align(written, heard) {
  const a = written.map(norm), b = heard.map(w => norm(w.text));
  const table = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i][j] = a[i] && a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const timed = [];
  let matched = 0;
  const gap = (i0, i1, j0, j1) => {
    if (i0 === i1) return;
    const start = j0 < j1 ? heard[j0].start : j0 ? heard[j0 - 1].end : heard[0].start;
    const end = j0 < j1 ? heard[j1 - 1].end : j1 < heard.length ? heard[j1].start : heard.at(-1).end;
    const step = Math.max(0, end - start) / (i1 - i0);
    for (let i = i0; i < i1; i++) timed.push({ text: written[i], start: start + step * (i - i0), end: start + step * (i - i0 + 1) });
  };
  let i = 0, j = 0, i0 = 0, j0 = 0;
  while (i < a.length && j < b.length) {
    if (a[i] && a[i] === b[j] && table[i][j] === table[i + 1][j + 1] + 1) {
      gap(i0, i, j0, j);
      timed.push({ text: written[i], start: heard[j].start, end: heard[j].end });
      matched++;
      i0 = ++i; j0 = ++j;
    } else if (table[i + 1][j] >= table[i][j + 1]) i++;
    else j++;
  }
  gap(i0, a.length, j0, b.length);
  return { words: timed, matched: a.length ? matched / a.length : 0 };
}

export function group(words) {
  const cues = [];
  let cue = [];
  const flush = () => { if (cue.length) cues.push(cue); cue = []; };
  for (const word of words) {
    const last = cue.at(-1);
    const length = cue.reduce((n, w) => n + w.text.length + 1, 0) + word.text.length;
    if (last && (length > MAX || word.start - last.end > 0.8 || word.end - cue[0].start > 6)) flush();
    cue.push(word);
    if (/[.!?…]["'”’)]*$/.test(word.text)) flush();
  }
  flush();
  return cues.map((c, i) => {
    const next = cues[i + 1]?.[0].start ?? Infinity;
    const start = c[0].start;
    // Leave short cues up a little longer, never into the next one.
    const end = Math.max(start + 0.05, Math.min(next, Math.max(c.at(-1).end, start + 1.2)));
    return { start, end, text: wrap(c.map(w => w.text)) };
  });
}

function wrap(words) {
  const text = words.join(' ');
  if (text.length <= 42) return text;
  let best = text, score = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
    if (Math.max(a.length, b.length) < score) { score = Math.max(a.length, b.length); best = `${a}\n${b}`; }
  }
  return best;
}

function stamp(seconds, mark) {
  const ms = Math.round(seconds * 1000);
  const pad = (n, size = 2) => String(n).padStart(size, '0');
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)}${mark}${pad(ms % 1000, 3)}`;
}

function write(metaFile, base, starts) {
  const voices = JSON.parse(readFileSync(metaFile, 'utf8')).voices ?? [];
  const passages = parseScript(readFileSync('SCRIPT.md', 'utf8'));
  const unknown = Object.keys(starts).filter(id => !passages.some(p => p.id === id));
  if (unknown.length) throw new Error(`No passage: ${unknown.join(', ')}.`);
  const report = [];
  const words = passages.flatMap(p => {
    const heard = voices.find(v => v.id === p.id)?.words;
    if (!heard?.length) throw new Error(`${metaFile} has no word times for "${p.id}".`);
    const at = starts[p.id] ?? (passages.length === 1 ? 0 : undefined);
    if (at === undefined) throw new Error(`Give the start on the timeline: --at ${p.id}=<seconds>.`);
    const result = align(p.text.split(/\s+/), heard);
    report.push({ passage: p.id, matched: Number(result.matched.toFixed(2)) });
    return result.words.map(w => ({ ...w, start: w.start + at, end: w.end + at }));
  }).sort((a, b) => a.start - b.start);
  const cues = group(words);
  writeFileSync(`${base}.srt`, cues.map((c, i) => `${i + 1}\n${stamp(c.start, ',')} --> ${stamp(c.end, ',')}\n${c.text}\n`).join('\n'));
  const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  writeFileSync(`${base}.vtt`, 'WEBVTT\n\n' + cues.map(c => `${stamp(c.start, '.')} --> ${stamp(c.end, '.')}\n${escape(c.text)}\n`).join('\n'));
  return { files: [`${base}.srt`, `${base}.vtt`], cues: cues.length, passages: report };
}

function mux(film, srt, out, lang) {
  if (existsSync(out)) throw new Error(`${out} already exists.`);
  const result = spawnSync('ffmpeg', ['-v', 'error', '-n', '-i', film, '-i', srt, '-map', '0:v', '-map', '0:a?', '-map', '1:0',
    '-c', 'copy', '-c:s', 'mov_text', '-metadata:s:s:0', `language=${LANGS[lang] ?? 'und'}`, '-disposition:s:0', 'default',
    '-movflags', '+faststart', out], { encoding: 'utf8' });
  if (result.error || result.status !== 0) throw new Error(`ffmpeg failed: ${result.error?.message ?? result.stderr.trim()}`);
  return { file: out };
}

function run([command, ...rest]) {
  const args = [], starts = {};
  let lang = 'nl';
  for (let i = 0; i < rest.length; i++) {
    if (command === 'write' && rest[i] === '--at') {
      const [, id, seconds] = /^([\w-]+)=(\d+(?:\.\d+)?)$/.exec(rest[++i] ?? '') ?? [];
      if (!id) throw new Error(USAGE);
      starts[id] = Number(seconds);
    } else if (command === 'mux' && rest[i] === '--lang' && rest[i + 1]) lang = rest[++i].slice(0, 2);
    else if (rest[i].startsWith('--')) throw new Error(USAGE);
    else args.push(rest[i]);
  }
  if (command === 'write' && args.length === 2) return write(...args, starts);
  if (command === 'mux' && args.length === 3) return mux(...args, lang);
  throw new Error(USAGE);
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  try {
    console.log(JSON.stringify(run(process.argv.slice(2)), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
