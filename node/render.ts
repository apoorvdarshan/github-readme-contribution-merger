import { execFileSync } from 'node:child_process';
import handler from '../api/merge';

export interface Rendered {
  status: number;
  headers: Record<string, string>;
  body: string;
}

/** The same renderer as the hosted API, called without a web server around it. */
export async function render(query: Record<string, string | string[] | undefined>, method = 'GET'): Promise<Rendered> {
  const result: Rendered = { status: 200, headers: {}, body: '' };
  const response = {
    setHeader(name: string, value: string) {
      result.headers[name] = value;
    },
    status(code: number) {
      result.status = code;
      return response;
    },
    send(body: string) {
      result.body = body;
    },
  };
  await handler({ method, query }, response);
  return result;
}

/** GitHub only answers with a token: from the environment, or from the GitHub CLI when it is signed in. */
export function useToken(): boolean {
  if (!process.env.GITHUB_TOKEN) {
    let token = process.env.GH_TOKEN;
    if (!token) {
      try {
        token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      } catch {
        token = '';
      }
    }
    if (token) process.env.GITHUB_TOKEN = token;
  }
  return Boolean(process.env.GITHUB_TOKEN);
}
