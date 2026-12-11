// Tests that cli.js actually runs.
//
// The rest of the suite imports lib/*.js and never cli.js, so a syntax error in
// the CLI passed every test. One did: a backtick inside the backtick-delimited
// USAGE template literal was committed, and `cli.js build` — the only sanctioned
// way to write a .foodnoms file — would not start at all, while `npm test`
// reported 93 of 93 passing.
//
// These run the CLI as a subprocess rather than importing it, because the file
// runs its command dispatch on import; a subprocess also checks the real entry
// point, shebang and argv handling.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const run = promisify(execFile);
const CLI = join(dirname(dirname(fileURLToPath(import.meta.url))), 'cli.js');

/** Run the CLI; resolve with {code, stdout, stderr} whether it exits 0 or not. */
async function cli(...args) {
  try {
    const { stdout, stderr } = await run(process.execPath, [CLI, ...args]);
    return { code: 0, stdout, stderr };
  } catch (error) {
    return { code: error.code ?? 1, stdout: error.stdout ?? '', stderr: error.stderr ?? '' };
  }
}

test('cli.js parses and prints usage when given no command', async () => {
  const { stdout, stderr } = await cli();
  const output = stdout + stderr;
  assert.ok(!/SyntaxError/.test(output), `cli.js failed to parse:\n${output}`);
  assert.match(output, /Usage:/);
  // Every command the usage text promises.
  for (const command of ['search', 'food', 'compute', 'build', 'url', 'read', 'cache-clear', 'timeline']) {
    assert.match(output, new RegExp(`cli\\.js ${command}\\b`), `usage does not mention "${command}"`);
  }
});

test('cli.js reports an unknown command without crashing', async () => {
  const { stdout, stderr } = await cli('no-such-command');
  assert.ok(!/SyntaxError/.test(stdout + stderr));
});

test('cli.js timeline converts a legacy URL offline', async () => {
  const steps = encodeURIComponent(JSON.stringify({
    Ninja: { steps: [[0, 15, 'Squash'], [15, 28, 'Carrot']] },
    Wok: { steps: [[15, 28, 'Squash in']] },
  }));
  const syncs = encodeURIComponent(JSON.stringify([
    { t: 15, label: 'Squash to wok' },
    { t: 28, label: 'Ready' },
  ]));
  const { code, stdout, stderr } = await cli(
    'timeline',
    `https://www.wolframcloud.com/obj/pirk0/RenderTimeline?steps=${steps}&syncs=${syncs}`,
  );

  assert.equal(code, 0, stderr);
  assert.ok(stdout.startsWith('```mermaid\ngantt\n'), stdout);
  assert.ok(stdout.trimEnd().endsWith('```'));
  // The milestone sits in the section whose step it completes, not a Milestones section.
  assert.ok(!stdout.includes('section Milestones'));
  assert.match(stdout.slice(0, stdout.indexOf('section Wok')), /Squash to wok :milestone/);
  // Dropping the terminal "Ready" marker is reported on stderr, not done silently.
  assert.match(stderr, /dropped milestone "Ready"/);
});

test('cli.js timeline without a URL explains itself instead of throwing a raw error', async () => {
  const { stdout, stderr } = await cli('timeline');
  assert.ok(!/SyntaxError/.test(stdout + stderr));
  assert.match(stdout + stderr, /usage: cli\.js timeline/);
});
