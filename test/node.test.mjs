// The command and the self-hosted server, with GitHub's answers made up.
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, beforeEach, test } from 'node:test';

const require = createRequire(import.meta.url);
const { main } = require('../dist/node/cli.js');
const { createMergerServer } = require('../dist/node/server.js');

const TOKEN = 'made-up-token';
const realFetch = globalThis.fetch;
const errors = [];
const realError = console.error;
let server;
let base;

before(async () => {
  process.env.GITHUB_TOKEN = TOKEN;
  globalThis.fetch = async (url, options) => {
    if (!String(url).startsWith('https://api.github.com/')) return realFetch(url, options);
    assert.equal(options.headers.Authorization, `bearer ${TOKEN}`);
    const { username } = JSON.parse(options.body).variables;
    const day = { date: '2026-12-20', contributionCount: 7, color: '#fff' };
    const user = username === 'ghost'
      ? null
      : { contributionsCollection: { contributionCalendar: { totalContributions: 7, weeks: [{ contributionDays: [day] }] } } };
    return new Response(JSON.stringify({ data: { user } }));
  };
  console.error = (text) => errors.push(text);
  server = createMergerServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
  server.close();
  globalThis.fetch = realFetch;
  console.error = realError;
});
beforeEach(() => {
  errors.length = 0;
});

test('writes one graph for several users', async () => {
  const file = path.join(mkdtempSync(path.join(tmpdir(), 'merger-')), 'graph.svg');
  assert.equal(await main(['alice', 'bob', '--mode', 'overlay', '--out', file]), 0);
  const svg = readFileSync(file, 'utf8');
  assert.match(svg, /^<svg /);
  assert.match(svg, /alice/);
  assert.match(svg, /bob/);
  assert.ok(!svg.includes(TOKEN));
});

test('names users it had to leave out', async () => {
  const file = path.join(mkdtempSync(path.join(tmpdir(), 'merger-')), 'graph.svg');
  assert.equal(await main(['alice', 'ghost', '-o', file]), 0);
  assert.match(errors.join('\n'), /ghost/);
});

test('explains mistakes and fails', async () => {
  assert.equal(await main(['not_a_name!']), 1);
  assert.match(errors.at(-1), /Invalid GitHub username: "not_a_name!"/);
  assert.equal(await main(['alice', '--theme', 'pink']), 2);
  assert.equal(await main(['alice', '--nope']), 2);
  assert.equal(await main([]), 2);
});

test('serves the page without the hosted site address or counter, and the API', async () => {
  const page = await (await fetch(base)).text();
  assert.match(page, /<title>/);
  assert.ok(!/\w\.apoorvdarshan\.com/.test(page));
  const graph = await fetch(`${base}/api/merge?users=alice,bob`);
  assert.equal(graph.status, 200);
  assert.equal(graph.headers.get('content-type'), 'image/svg+xml');
  assert.equal((await fetch(`${base}/api/merge`)).status, 400);
  assert.equal((await fetch(`${base}/../package.json`)).status, 404);
});
