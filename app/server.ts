import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const prototypeVersions = ['1.6.1', '1.7.3'];

// Each page changes one built-in the way Prototype.js does, or loads Prototype.js itself.
const headOfPage = new Map([
  ['/entries-deleted', '<script>delete Array.prototype.entries;</script>'],
  ['/entries-values', '<script>Array.prototype.entries = function () { return this.slice(); };</script>'],
  ['/starts-with', '<script>String.prototype.startsWith = function (pattern) { return this.indexOf(pattern) === 0; };</script>'],
  ['/array-from', '<script>Array.from = function (iterable) { return Array.prototype.slice.call(iterable); };</script>'],
  ['/array-to-json', "<script>Array.prototype.toJSON = function () { return '[]'; };</script>"],
  ...prototypeVersions.map((version) => [`/prototype-${version}`, `<script src="/prototype-${version}.js"></script>`] as const),
]);

const body = `<ul><li>a</li><li>b</li></ul>
<p onclick="document.querySelector('output').textContent = 'Delete account'">Delete account</p>
<div id="p" onclick="document.querySelector('output').textContent = 'Save'">Save</div>
<output></output>
<span id="email">Email</span> <input aria-labelledby="email">
<iframe srcdoc="<button>Help</button>"></iframe>`;

const pageOf = (head: string): string => `<!doctype html><title>Prototype.js repro</title>${head}${body}`;

const scriptVersionOf = (path: string): string | undefined =>
  prototypeVersions.find((version) => path === `/prototype-${version}.js`);

createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://127.0.0.1');
  const head = headOfPage.get(pathname);
  if (head !== undefined) return response.writeHead(200, { 'content-type': 'text/html' }).end(pageOf(head));
  const version = scriptVersionOf(pathname);
  if (version === undefined) return response.writeHead(404).end();
  const script = await readFile(new URL(`prototype-${version}.js`, import.meta.url));
  return response.writeHead(200, { 'content-type': 'text/javascript' }).end(script);
}).listen(Number(process.env.PORT), '127.0.0.1');
