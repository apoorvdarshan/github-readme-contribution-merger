import { readFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import path from 'node:path';
import { render } from './render';

/** The builder page and /api/merge, for hosting it yourself without Cloudflare. */
export function createMergerServer(): Server {
  const page = readFileSync(path.join(__dirname, '../public/index.html'));
  return createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', 'http://localhost');
    try {
      if (url.pathname === '/api/merge') {
        const query: Record<string, string> = {};
        for (const [key, value] of url.searchParams) query[key] ??= value;
        const { status, headers, body } = await render(query, request.method);
        response.writeHead(status, { ...headers, 'Access-Control-Allow-Origin': '*' }).end(body);
      } else if (url.pathname === '/' && (request.method === 'GET' || request.method === 'HEAD')) {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(request.method === 'HEAD' ? undefined : page);
      } else {
        response.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
      }
    } catch {
      if (!response.headersSent) response.writeHead(500, { 'Content-Type': 'text/plain' });
      response.end('Something went wrong');
    }
  });
}
