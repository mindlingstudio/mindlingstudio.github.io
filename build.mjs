// Builds the site into dist/. Run "npm start" to edit and preview it on this computer.
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DESIGNS, check, esc, render } from './src/core.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const at = (...p) => path.join(root, ...p);
const read = (...p) => readFile(at(...p), 'utf8');

function usedFiles(c) {
  const d = Object.values(c.designs).map((x) => x.background.image);
  return [...Object.values(c.images), ...Object.values(c.fonts), ...d].filter((v) => v?.startsWith('assets/'));
}

export async function build(out = at('dist')) {
  const raw = await read('site.config.json');
  let config;
  try { config = JSON.parse(raw); } catch (e) { throw new Error(`site.config.json is not valid JSON: ${e.message}`); }
  const problems = check(config);
  if (!problems.length) for (const f of usedFiles(config)) if (!existsSync(at(f))) problems.push(`File not found: ${f}`);
  if (problems.length) throw new Error(`Please fix site.config.json:\n- ${problems.join('\n- ')}`);

  const base = await read('src/designs/base.css');
  const css = { base, design: await read(`src/designs/${config.design}.css`) };
  const html = render(config, { css });

  await rm(out, { recursive: true, force: true });
  await mkdir(path.join(out, 'admin/designs'), { recursive: true });
  const put = (name, body) => writeFile(path.join(out, name), body);
  await cp(at('assets'), path.join(out, 'assets'), { recursive: true, filter: (f) => !f.endsWith('.gitkeep') });
  await put('index.html', html);
  await cp(at('src/site.js'), path.join(out, 'site.js'));
  await put('404.html', notFound(config));
  await put('site.webmanifest', JSON.stringify({
    name: config.site.name, start_url: '/', display: 'browser', background_color: '#10141E', theme_color: '#10141E',
    icons: [
      { src: 'assets/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'assets/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: 'assets/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }, null, 2));
  await put('version.json', JSON.stringify({ settings: createHash('sha256').update(raw).digest('hex') }));
  for (const f of ['index.html', 'admin.css', 'admin.js']) await cp(at('src/admin', f), path.join(out, 'admin', f));
  await put('admin/index.html', (await read('src/admin/index.html'))
    .replaceAll('{{repository}}', esc(config.github.repository)).replaceAll('{{branch}}', esc(config.github.branch))
    .replaceAll('{{owner}}', esc(config.github.repository.split('/')[0])));
  await cp(at('src/core.mjs'), path.join(out, 'admin/core.mjs'));
  for (const d of ['base', ...Object.keys(DESIGNS)]) await cp(at(`src/designs/${d}.css`), path.join(out, `admin/designs/${d}.css`));
  return config;
}

function notFound({ site }) {
  return `<!doctype html><html lang="${esc(site.language || 'en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | ${esc(site.name)}</title><link rel="icon" href="/assets/icons/favicon.svg"><style>@font-face{font-family:IS;src:url(/assets/fonts/InstrumentSans-Bold.woff2)}body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:20px;background:#FFD83D;color:#10141E;font:700 24px/1.2 IS,sans-serif;text-align:center}img{width:min(90vw,380px)}a{padding:16px 28px;border-radius:32px;background:#10141E;color:#FFD83D;text-decoration:none;font-size:19px}</style></head><body><img src="/assets/mino/searching.svg" alt=""><p style="margin:0">Mino can’t find this page.</p><a href="/">Go to ${esc(site.name)}</a></body></html>\n`;
}

const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon', woff2: 'font/woff2' };
const UPLOAD = /^assets\/uploads\/[a-z0-9][\w-]*\.(svg|png|jpe?g|webp|avif|ico|woff2)$/;

/** A preview server for this computer only. The admin page can save straight to site.config.json. */
export async function serve(port = 4321) {
  const { createServer } = await import('node:http');
  const hosts = new Set([`localhost:${port}`, `127.0.0.1:${port}`]);
  await build();
  let turn = Promise.resolve();
  const inTurn = (job) => (turn = turn.then(job, job));

  const server = createServer(async (req, res) => {
    const send = (code, body, type = 'text/plain; charset=utf-8', extra = {}) => res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store', ...extra }).end(body);
    try {
      if (!hosts.has(req.headers.host)) return send(403, 'Forbidden');
      const url = new URL(req.url, `http://${req.headers.host}`);
      if (url.pathname.startsWith('/__local/')) {
        const origin = req.headers.origin;
        if (origin && origin !== `http://${req.headers.host}`) return send(403, 'Forbidden');
        if (req.method === 'GET' && url.pathname === '/__local/config') return send(200, await read('site.config.json'), TYPES.json);
        if (req.method !== 'PUT' || !origin) return send(405, 'Not allowed');
        const chunks = []; let size = 0;
        for await (const c of req) { size += c.length; if (size > 6e6) return send(413, 'Too large'); chunks.push(c); }
        const body = Buffer.concat(chunks);
        if (url.pathname === '/__local/config') {
          const problems = check(JSON.parse(body.toString()));
          if (problems.length) return send(422, problems.join('\n'));
          await inTurn(async () => { await writeFile(at('site.config.json'), body); await build(); });
          return send(200, 'Saved');
        }
        const file = url.searchParams.get('file') ?? '';
        if (url.pathname === '/__local/upload' && UPLOAD.test(file)) { await writeFile(at(file), body); return send(200, 'Saved'); }
        return send(400, 'Unknown request');
      }
      let name = decodeURIComponent(url.pathname);
      if (name === '/admin') return send(302, '', undefined, { location: '/admin/' });
      if (name.endsWith('/')) name += 'index.html';
      // One at a time, so a page never loads while the site is being rebuilt.
      await inTurn(async () => {
        if (name === '/index.html' || name === '/admin/index.html') await build();
        const file = path.join(at('dist'), path.normalize(name));
        if (!file.startsWith(at('dist') + path.sep) || !existsSync(file) || !(await stat(file)).isFile()) return send(404, await read('dist/404.html'), TYPES.html);
        send(200, await readFile(file), TYPES[path.extname(file).slice(1)] ?? 'application/octet-stream', { 'access-control-allow-origin': '*' });
      });
    } catch (e) { send(500, e.message); }
  });
  await new Promise((ok, no) => server.once('error', no).listen(port, '127.0.0.1', ok));
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.includes('--serve')) {
      const port = Number(process.env.PORT) || 4321;
      await serve(port);
      console.log(`Website:  http://localhost:${port}\nAdmin:    http://localhost:${port}/admin/\nPress Ctrl+C to stop.`);
    } else {
      const c = await build();
      console.log(`Built dist/ with the design "${DESIGNS[c.design]}".`);
    }
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
