import { lstatSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';

function parse(raw) {
  const value = JSON.parse(raw);
  const fields = ['name', 'illustration', 'motion'];
  if (!value || !['compare', 'default'].includes(value.reuse) ||
      !fields.every(k => typeof value[k] === 'string' && value[k].trim()) ||
      Object.keys(value).length !== 4) {
    throw new Error('Expected name, illustration, motion and reuse (compare or default).');
  }
  return value;
}

function read(file) {
  let stat;
  try {
    stat = lstatSync(file);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
  if (!stat.isFile()) throw new Error('Expected a regular visual-style.json file.');
  return parse(readFileSync(file, 'utf8'));
}

function run([command, slug, ...extra]) {
  if (!['read', 'save', 'replace'].includes(command) || extra.length ||
      !slug?.trim() || ['.', '..'].includes(slug) || /[\\/:]/.test(slug)) {
    throw new Error('Usage: visual-style.mjs read|save|replace <kit-folder-name>');
  }
  const home = process.env.EXPLAINER_VIDEO_HOME || join(homedir(), 'ExplainerVideo');
  const kit = join(home, 'brand-kits', slug);
  if (!lstatSync(kit).isDirectory() || !lstatSync(join(kit, 'DESIGN.md')).isFile()) {
    throw new Error('Expected an existing brand kit with DESIGN.md.');
  }
  const file = join(kit, 'visual-style.json');
  const current = read(file);
  if (command === 'read') return current;
  if (command === 'save' && current) throw new Error('Preference already exists.');
  if (command === 'replace' && !current) throw new Error('No preference to replace.');
  const data = JSON.stringify(parse(readFileSync(0, 'utf8')), null, 2) + '\n';
  const options = { flag: 'wx', mode: 0o600 };
  if (command === 'save') {
    writeFileSync(file, data, options);
  } else {
    const temp = file + '.' + randomUUID();
    writeFileSync(temp, data, options);
    try {
      renameSync(temp, file);
    } catch (error) {
      unlinkSync(temp);
      throw error;
    }
  }
  return read(file);
}

try {
  console.log(JSON.stringify(run(process.argv.slice(2))));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
