#!/usr/bin/env node
import { writeFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { THEME_NAMES } from '../src/themes';
import { render, useToken } from './render';
import { createMergerServer } from './server';

const HELP = `Merge the contribution graphs of several GitHub users into one SVG.

  github-contribution-merger alice bob --out graph.svg
  github-contribution-merger alice bob --mode overlay --colors 39d353,58a6ff > graph.svg
  github-contribution-merger serve --port 8080          the builder page and /api/merge

  --out, -o     file to write (standard output when left out)
  --mode        sum (default) or overlay, which colors each day by its top contributor
  --theme       ${THEME_NAMES.join(', ')}
  --colors      6-digit hex colors without #, one per user, instead of a theme
  --bg          dark (default) or light, with --colors
  --port        port for serve, 8080 by default ($PORT works too)
  --host        address for serve, 127.0.0.1 by default ($HOST works too)

It needs a GitHub token without any scopes in $GITHUB_TOKEN, or a signed-in GitHub CLI (gh).`;

const NO_TOKEN = 'No GitHub token. Set GITHUB_TOKEN to one without any scopes (https://github.com/settings/tokens), or run gh auth login.';

export async function main(args: string[]): Promise<number> {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        out: { type: 'string', short: 'o' },
        mode: { type: 'string' },
        theme: { type: 'string' },
        colors: { type: 'string' },
        bg: { type: 'string' },
        port: { type: 'string' },
        host: { type: 'string' },
        help: { type: 'boolean', short: 'h' },
        version: { type: 'boolean', short: 'v' },
      },
    });
  } catch (error) {
    console.error((error as Error).message);
    return 2;
  }
  const { values, positionals } = parsed;

  if (values.version) {
    const { version } = JSON.parse(readFileSync(path.join(__dirname, '../../package.json'), 'utf8'));
    console.log(`github-contribution-merger ${version}`);
    return 0;
  }
  if (values.help || positionals.length === 0) {
    (values.help ? console.log : console.error)(HELP);
    return values.help ? 0 : 2;
  }
  if (!useToken()) {
    console.error(NO_TOKEN);
    return 1;
  }

  if (positionals[0] === 'serve' && positionals.length === 1) {
    const port = Number(values.port ?? process.env.PORT ?? 8080);
    const host = values.host ?? process.env.HOST ?? '127.0.0.1';
    const server = createMergerServer();
    await new Promise<void>((resolve, reject) => server.once('error', reject).listen(port, host, resolve));
    console.log(`Contribution merger at http://${host === '0.0.0.0' ? 'localhost' : host}:${port}`);
    for (const signal of ['SIGINT', 'SIGTERM'] as const) process.once(signal, () => process.exit(0));
    return new Promise(() => {}); // runs until it is stopped
  }

  if (values.mode && !['sum', 'overlay'].includes(values.mode)) {
    console.error('--mode is sum or overlay');
    return 2;
  }
  if (values.theme && !THEME_NAMES.includes(values.theme)) {
    console.error(`--theme is one of: ${THEME_NAMES.join(', ')}`);
    return 2;
  }
  const users = positionals.flatMap((name) => name.split(',')).filter(Boolean);
  const { status, headers, body } = await render({
    users: users.join(','),
    mode: values.mode,
    theme: values.theme,
    colors: values.colors,
    bg: values.bg,
  });
  if (status !== 200) {
    const text = />([^<]*)<\/text>/.exec(body)?.[1] ?? 'Could not make the graph';
    console.error(text.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
    return 1;
  }
  if (headers['X-Failed-Users']) console.error(`Left out, could not be read: ${headers['X-Failed-Users']}`);
  if (values.out) writeFileSync(values.out, body);
  else process.stdout.write(body);
  return 0;
}

if (require.main === module) {
  main(process.argv.slice(2)).then(
    (code) => {
      process.exitCode = code;
    },
    (error: Error) => {
      console.error(error.message);
      process.exitCode = 1;
    },
  );
}
