// Builds dist/ for npm and Docker. The page people host themselves leaves out what belongs to the
// hosted site: its visitor counter, address and search data.
import { execFileSync } from 'node:child_process';
import { chmodSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '-p', 'tsconfig.node.json'], { stdio: 'inherit' });
chmodSync('dist/node/cli.js', 0o755);

const page = readFileSync('public/index.html', 'utf8');
const parts = {
  'visitor counter': /\s*<script>\s*\/\/ Public visitor count[\s\S]*?<\/script>/,
  'search data': /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,
  'canonical link': /\n\s*<link rel="canonical"[^>]*>/,
  'link previews': /(?:\n\s*<meta (?:property="og:|name="twitter:)[^\n]*>)+/,
};
let own = page;
for (const [name, pattern] of Object.entries(parts)) {
  const without = own.replace(pattern, '');
  if (without === own) throw new Error(`The ${name} of the hosted site was not found in public/index.html`);
  own = without;
}
if (/(?:visits|github-contribution-merger)\.apoorvdarshan\.com/.test(own)) throw new Error('The page still points at the hosted site');
mkdirSync('dist/public');
writeFileSync('dist/public/index.html', own);
