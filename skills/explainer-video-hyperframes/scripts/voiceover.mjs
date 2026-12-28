// Narration takes for a HyperFrames project, from the locked SCRIPT.md. Run in the project root.
// Local engines only (voicestudio, say). Never calls a paid or cloud service.
import { accessSync, constants, existsSync, mkdirSync, readFileSync, realpathSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { delimiter, join, relative, isAbsolute, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const VO = 'assets/vo';
const STATE = `${VO}/voiceover.json`;
const APP_CLI = '/Applications/VoiceStudio.app/Contents/Resources/cli/voicestudio';
const USAGE = `Usage (in the project root):
  voiceover.mjs plan    [--take draft|final]
  voiceover.mjs make    [--take draft|final] [--redo <passage>]
  voiceover.mjs import  <passage> <audio file in the project> [--take draft|final]
  voiceover.mjs request [--take draft|final]
  voiceover.mjs samples --voices "A,B" --text "<sentence>" [--take draft|final]`;

const json = (file, fallback) => {
  if (!existsSync(file)) {
    if (fallback !== undefined) return fallback;
    throw new Error(`${file} is missing.`);
  }
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`${file} is not valid JSON: ${error.message}`);
  }
};

/** Spoken paragraphs per passage. Headings, comments, blockquotes, rules and frontmatter are not spoken. */
export function parseScript(markdown) {
  const body = markdown.replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---(\n|$)/, '');
  const parts = body.split(/<!--\s*passage:\s*(.*?)\s*-->/);
  const passages = [];
  for (let i = 0; i < parts.length; i += 2) {
    const id = i ? parts[i - 1] : 'narrator';
    const text = parts[i]
      .replace(/<!--[\s\S]*?-->/g, '')
      .split(/\n\s*\n/)
      .map(block => block.split('\n')
        .filter(line => !/^\s*(#{1,6}\s|>|([-*_]\s*){3,}$)/.test(line))
        .map(line => line.trim()).filter(Boolean).join(' ')
        .replace(/(\*\*|__)(.+?)\1/g, '$2')
        .replace(/(?<![\p{L}\p{N}*_])([*_])(?=\S)(.+?)(?<=\S)\1(?![\p{L}\p{N}*_])/gu, '$2'))
      .filter(Boolean).join('\n\n');
    if (!text) {
      if (i) throw new Error(`Passage "${id}" has no spoken text.`);
      continue;
    }
    if (!/^[A-Za-z0-9_-]+$/.test(id)) throw new Error(`Passage id "${id}" may contain only letters, digits, - and _.`);
    if (passages.some(p => p.id === id)) throw new Error(`Passage id "${id}" is used twice.`);
    passages.push({ id, text });
  }
  if (!passages.length) throw new Error('SCRIPT.md has no spoken text.');
  return passages;
}

/** Whole words, case-sensitive, longest first, in one pass so a replacement is never replaced again. */
export function pronounce(text, lexicon, engine) {
  const say = new Map();
  for (const [word, value] of Object.entries(lexicon)) {
    const spoken = value && typeof value === 'object' ? value[engine] ?? value.default : value;
    if (word && typeof spoken === 'string' && spoken) say.set(word, spoken);
  }
  if (!say.size) return text;
  const words = [...say.keys()].sort((a, b) => b.length - a.length)
    .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${words.join('|')})(?![\\p{L}\\p{N}_])`, 'gu');
  return text.replace(pattern, word => say.get(word));
}

/** Words that voices often get wrong: anything with a digit, and abbreviations in capitals. */
const doubtful = text => [...new Set(text.match(/[\p{L}\p{N}#]*\p{N}[\p{L}\p{N}.,:%]*(?<![.,:])|(?<!\p{L})\p{Lu}{2,}(?!\p{L})/gu) ?? [])];

function load(take) {
  if (!['draft', 'final'].includes(take)) throw new Error('--take must be draft or final.');
  const profile = json('voice.json')[take];
  if (!profile?.engine) throw new Error(`voice.json has no ${take}.engine.`);
  if (!existsSync('SCRIPT.md')) throw new Error('SCRIPT.md is missing.');
  const lexicon = json('pronunciation.json', {});
  const state = json(STATE, { takes: {} });
  const key = JSON.stringify(Object.entries(profile).sort(([a], [b]) => (a < b ? -1 : 1)));
  const passages = parseScript(readFileSync('SCRIPT.md', 'utf8')).map(p => {
    const spoken = pronounce(p.text, lexicon, profile.engine);
    const hash = createHash('sha256').update(JSON.stringify([key, p.id, spoken])).digest('hex').slice(0, 12);
    const audio = state.takes[hash];
    return { ...p, spoken, hash, audio: audio && existsSync(audio) ? audio : null };
  });
  return { profile, lexicon, state, passages };
}

function save(state) {
  mkdirSync(VO, { recursive: true });
  writeFileSync(`${STATE}.tmp`, JSON.stringify(state, null, 2) + '\n');
  renameSync(`${STATE}.tmp`, STATE);
}

function voicestudio() {
  const dirs = (process.env.PATH ?? '').split(delimiter).filter(Boolean).map(d => join(d, 'voicestudio'));
  for (const file of [process.env.VOICESTUDIO_CLI, ...dirs, join(homedir(), '.local/bin/voicestudio'), APP_CLI, join(homedir(), APP_CLI)]) {
    try {
      if (!file || !statSync(file).isFile()) continue;
      accessSync(file, constants.X_OK);
      return file;
    } catch { /* try the next place */ }
  }
  throw new Error('VoiceStudio is not installed. See references/voicestudio.md.');
}

function exec(command, args) {
  const result = spawnSync(command, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (result.error) throw new Error(`${command}: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`${command} failed: ${(result.stderr || result.stdout || '').trim().slice(-800)}`);
}

/** `speech_model` is a VoiceStudio engine id, or "mlx-audio/<model>" for one model in that engine. */
function engineFor(cli, speechModel) {
  const [engine, model] = speechModel.split('/');
  const result = spawnSync(cli, ['--json', 'engines', 'list'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  let row;
  try {
    row = JSON.parse(result.stdout).tts.backends.find(b => b.id === engine);
  } catch {
    throw new Error(`VoiceStudio gave no list of speech models: ${(result.stderr || result.error?.message || '').trim().slice(-400)}`);
  }
  // The command can only choose the engine; the model inside mlx-audio is a setting in the app.
  if (!row?.available || (model && row.active_model_id !== model)) {
    throw new Error(`Speech model "${speechModel}" is not ready in VoiceStudio${model && row?.available ? ` (${engine} is set to "${row.active_model_id}")` : ''}. See "Fast draft, full final" in references/voicestudio.md.`);
  }
  return engine;
}

const cliJson = (cli, args) => {
  const result = spawnSync(cli, ['--json', ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  try {
    return JSON.parse(result.stdout);
  } catch {
    throw new Error(`voicestudio ${args.join(' ')} failed: ${(result.stderr || result.error?.message || '').trim().slice(-400)}`);
  }
};

/** The `speak` command has no option for steps, so this sends its request (POST /generate) to the same backend itself. */
function speakWithSteps(cli, input, out, { voice, language, speed, seed, instruct, steps }, engine) {
  if (!Number.isInteger(steps) || steps < 1 || steps > 64) throw new Error('steps in voice.json must be a whole number from 1 to 64.');
  if (engine === 'mlx-audio') throw new Error('VoiceStudio ignores steps for mlx-audio models. Remove steps, or choose another speech_model.');
  const voices = cliJson(cli, ['voices', 'list']);
  const named = voices.filter(v => v.name.trim().toLowerCase() === voice.trim().toLowerCase());
  const found = voices.find(v => v.id === voice) ?? (named.length === 1 ? named[0] : null);
  if (!found) throw new Error(named.length ? `Several voices are named "${voice}". Use an id: ${named.map(v => v.id).join(', ')}.` : `VoiceStudio has no voice "${voice}".`);
  const { url } = cliJson(cli, ['status']);
  if (!url) throw new Error('VoiceStudio is not running. Open the app and try again.');
  const fields = { profile_id: found.id, num_step: steps, engine, language, speed, seed, instruct };
  const args = ['-sS', '--max-time', '3600', '-o', out, '-w', '%{http_code}', '-F', `text=<${input}`];
  for (const [name, value] of Object.entries(fields)) {
    if (value != null && value !== '') args.push('--form-string', `${name}=${value}`);
  }
  const result = spawnSync('curl', [...args, `${url.replace(/\/+$/, '')}/generate`], { encoding: 'utf8' });
  if (result.error || result.status !== 0) throw new Error(`VoiceStudio at ${url}: ${(result.error?.message || result.stderr).trim()}`);
  if (result.stdout === '200') return;
  if (['401', '403'].includes(result.stdout)) throw new Error('This VoiceStudio backend needs an API key, which this script does not use. Remove steps from voice.json.');
  throw new Error(`VoiceStudio failed (HTTP ${result.stdout}): ${existsSync(out) ? readFileSync(out, 'utf8').slice(0, 400) : ''}`);
}

/** Writes to a temporary file first, so a failed run never leaves half a take. */
function speak(text, profile, out) {
  const { engine, voice, language, speed, seed, instruct, rate, steps, speech_model: speechModel } = profile;
  if (!['voicestudio', 'say'].includes(engine)) {
    throw new Error(`This script does not generate with "${engine}". Make the take as voice.md describes, then use import.`);
  }
  if (!voice) throw new Error('voice.json has no voice yet. Choose one from samples first.');
  const temp = out.replace(/\.wav$/, '.part.wav');
  const input = `${temp}.txt`;
  const aiff = `${temp}.aiff`;
  writeFileSync(input, text);
  try {
    if (engine === 'voicestudio') {
      const cli = voicestudio();
      const model = speechModel ? engineFor(cli, speechModel) : undefined;
      const args = ['--json', 'speak', '--voice', voice, '--text-file', input, '-o', temp, '--overwrite', '--timeout', '3600'];
      if (language) args.push('--language', language);
      if (speed != null) args.push('--speed', String(speed));
      if (seed != null) args.push('--seed', String(seed));
      if (instruct) args.push('--instruct', instruct);
      if (model) args.push('--engine', model);
      if (steps == null) exec(cli, args);
      else speakWithSteps(cli, input, temp, profile, model);
    } else {
      exec('say', ['-v', voice, ...(rate ? ['-r', String(rate)] : []), '-o', aiff, '-f', input]);
      exec('ffmpeg', ['-v', 'error', '-y', '-i', aiff, temp]);
    }
    if (!existsSync(temp) || !statSync(temp).size) throw new Error(`${engine} made no audio.`);
    renameSync(temp, out);
  } finally {
    for (const file of [input, aiff, temp]) rmSync(file, { force: true });
  }
}

function freshPath(id, hash) {
  for (let n = 1; ; n++) {
    const file = `${VO}/${id}-${hash}${n > 1 ? `-${n}` : ''}.wav`;
    if (!existsSync(file)) return file;
  }
}

function run([command, ...rest]) {
  const options = { take: 'draft' };
  const args = [];
  const allowed = { plan: ['take'], make: ['take', 'redo'], import: ['take'], request: ['take'], samples: ['take', 'voices', 'text'] }[command];
  if (!allowed) throw new Error(USAGE);
  for (let i = 0; i < rest.length; i++) {
    if (!rest[i].startsWith('--')) { args.push(rest[i]); continue; }
    const name = rest[i].slice(2);
    if (!allowed.includes(name) || rest[i + 1] === undefined) throw new Error(USAGE);
    options[name] = rest[++i];
  }
  if (args.length !== (command === 'import' ? 2 : 0)) throw new Error(USAGE);

  if (command === 'samples') {
    const profile = json('voice.json')[options.take];
    const voices = (options.voices ?? '').split(',').map(v => v.trim()).filter(Boolean);
    if (!profile || !voices.length || !options.text) throw new Error(USAGE);
    const text = pronounce(options.text, json('pronunciation.json', {}), profile.engine);
    mkdirSync(`${VO}/samples`, { recursive: true });
    return voices.map((voice, i) => {
      const audio = `${VO}/samples/${i + 1}-${voice.replace(/[^\p{L}\p{N}_-]+/gu, '-')}.wav`;
      speak(text, { ...profile, voice }, audio);
      return { voice, audio };
    });
  }

  const { profile, state, passages } = load(options.take);
  const find = id => {
    const passage = passages.find(p => p.id === id);
    if (!passage) throw new Error(`No passage "${id}". Passages: ${passages.map(p => p.id).join(', ')}.`);
    return passage;
  };

  if (command === 'plan') {
    return {
      engine: profile.engine,
      characters: passages.reduce((sum, p) => sum + p.spoken.length, 0),
      passages: passages.map(p => ({
        id: p.id, status: p.audio ? 'ready' : 'to make', characters: p.spoken.length, check: doubtful(p.spoken), spoken: p.spoken,
      })),
    };
  }
  if (command === 'import') {
    const passage = find(args[0]);
    const file = relative(realpathSync('.'), realpathSync(args[1]));
    if (isAbsolute(file) || file.split(sep)[0] === '..') throw new Error('Copy the recording into the project first.');
    if (!statSync(file).isFile() || !statSync(file).size) throw new Error('The recording is empty or not a file.');
    state.takes[passage.hash] = file.split(sep).join('/');
    save(state);
    return { id: passage.id, audio: state.takes[passage.hash] };
  }
  if (command === 'make') {
    if (options.redo) find(options.redo);
    mkdirSync(VO, { recursive: true });
    return passages.map(p => {
      if (p.audio && p.id !== options.redo) return { id: p.id, status: 'unchanged', audio: p.audio };
      const audio = freshPath(p.id, p.hash);
      speak(p.spoken, profile, audio);
      state.takes[p.hash] = audio;
      save(state);
      return { id: p.id, status: 'made', audio };
    });
  }
  const missing = passages.filter(p => !p.audio).map(p => p.id);
  if (missing.length) throw new Error(`No current take for: ${missing.join(', ')}. Run make or import first.`);
  return {
    lang: json('voice.json').language ?? profile.language ?? 'nl',
    speed: 1,
    lines: passages.map(p => ({ id: p.id, audio: p.audio })),
    bgm: { mode: 'none' },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  try {
    console.log(JSON.stringify(run(process.argv.slice(2)), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
