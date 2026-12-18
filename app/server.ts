import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const contentTypes = new Map([
  ['/index.html', 'text/html'],
  ['/inline.html', 'text/html'],
  ['/prototype.js', 'text/javascript'],
]);

const fileOf = (url = '/'): string => {
  const { pathname } = new URL(url, 'http://127.0.0.1');
  return pathname === '/' ? '/index.html' : pathname;
};

createServer(async (request, response) => {
  const file = fileOf(request.url);
  const contentType = contentTypes.get(file);
  if (contentType === undefined) return response.writeHead(404).end();
  const body = await readFile(new URL(`.${file}`, import.meta.url));
  return response.writeHead(200, { 'content-type': contentType }).end(body);
}).listen(Number(process.env.PORT), '127.0.0.1');
