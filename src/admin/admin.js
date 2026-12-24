import { BUTTON_STYLES, DESIGNS, FONTS, ICONS, POSES, check, esc, hints, render } from './core.mjs';

const $ = (s, el = document) => el.querySelector(s);
const { repository, branch } = document.documentElement.dataset;
const FILE = 'site.config.json';
const KEY = 'mindling-key';
const AUTHOR = { name: 'Mindling', email: 'mindlingstudio@users.noreply.github.com' };

let config;            // what is being edited
let saved = '';        // the last published settings, as text
let version = '';      // GitHub's id for the published file
const uploads = {};     // chosen files that are not published yet: path -> { base64, type }
let openLink = -1;
let busy = false;
let store;

/* Saving: on this computer while you run "npm start", otherwise on GitHub. */

const toBase64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768)); return btoa(s); };
const fromBase64 = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

const localStore = {
  local: true,
  async load() { return { text: await (await fetch('../__local/config')).text(), version: '' }; },
  async upload(path, base64) { await this.put(`../__local/upload?file=${encodeURIComponent(path)}`, fromBase64(base64)); },
  async save(text) { await this.put('../__local/config', text); return ''; },
  async put(url, body) { const r = await fetch(url, { method: 'PUT', body }); if (!r.ok) throw new Error(await r.text()); },
};

function githubStore(key) {
  const call = async (path, body) => {
    let r;
    try {
      r = await fetch(`https://api.github.com/repos/${repository}/contents/${path}${body ? '' : `?ref=${encodeURIComponent(branch)}`}`, {
        method: body ? 'PUT' : 'GET', cache: 'no-store',
        headers: { authorization: `Bearer ${key}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' },
        body: body && JSON.stringify({ ...body, branch, committer: AUTHOR, author: AUTHOR }),
      });
    } catch { throw new Error('Couldn’t reach GitHub. Check your connection and try again.'); }
    if (r.ok) return r.json();
    throw Object.assign(new Error({
      401: 'GitHub didn’t accept this key. It may have expired. Create a new one and sign in again.',
      403: 'This key isn’t allowed to change the website. It needs “Contents: Read and write” for this repository.',
      404: `This key can’t open ${repository}. Check that the key was made for that repository.`,
      409: 'The page was changed somewhere else since you opened it. Reload to get the newest version. Your unpublished changes will be lost.',
      422: 'GitHub refused the change. Reload the page and try again.',
    }[r.status] ?? `GitHub had a problem (${r.status}). Try again in a minute.`), { status: r.status });
  };
  return {
    async load() {
      const f = await call(FILE);
      return { text: new TextDecoder().decode(fromBase64(f.content.replace(/\s/g, ''))), version: f.sha };
    },
    async upload(path, base64) { await call(path, { message: `Add ${path.split('/').pop()}`, content: base64 }); },
    async save(text, sha) {
      const r = await call(FILE, { message: 'Update the page', content: toBase64(new TextEncoder().encode(text)), sha });
      return r.content.sha;
    },
  };
}

/* Settings are read and written by their path, for example "site.name". */

const get = (path) => path.split('.').reduce((o, k) => o?.[k], config);
const set = (path, value) => { const keys = path.split('.'); const last = keys.pop(); keys.reduce((o, k) => o[k], config)[last] = value; };
const asText = () => `${JSON.stringify(config, null, 2)}\n`;
const sameAsSaved = () => JSON.stringify(config) === JSON.stringify(JSON.parse(saved));

let ids = 0;
const wrap = (label, control) => { const id = `f${ids++}`; return `<div class="field"><label for="${id}">${label}</label>${control(id)}</div>`; };
const textField = (label, path, type = 'text', extra = '') => wrap(label, (id) => `<input id="${id}" type="${type}" data-path="${path}" value="${esc(get(path))}" ${extra}>`);
const area = (label, path) => wrap(label, (id) => `<textarea id="${id}" data-path="${path}">${esc(get(path))}</textarea>`);
const select = (label, path, options, redraw = false) => wrap(label, (id) => `<select id="${id}" data-path="${path}" ${redraw ? 'data-redraw' : ''}>${Object.entries(options).map(([v, t]) => `<option value="${esc(v)}" ${v === get(path) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`);
const color = (label, path) => wrap(label, (id) => `<div class="color"><input type="color" data-path="${path}" value="${esc(get(path))}" aria-label="${label}, picker"><input id="${id}" data-path="${path}" value="${esc(get(path))}" maxlength="7" spellcheck="false"></div>`);
const range = (label, path, max, unit) => wrap(label, (id) => `<div class="range"><input id="${id}" type="range" min="0" max="${max}" data-path="${path}" data-unit="${unit}" value="${get(path)}"><output for="${id}">${get(path)}${unit}</output></div>`);
const toggle = (label, path) => `<label class="check"><input type="checkbox" data-path="${path}" ${get(path) ? 'checked' : ''}> ${label}</label>`;
const title = (s) => s[0].toUpperCase() + s.slice(1);
const named = (list) => Object.fromEntries(list.map((v) => [v, title(v)]));
const address = (path) => (uploads[path] ? `data:${uploads[path].type};base64,${uploads[path].base64}` : `../${path}`);

function file(label, path, { font = false, empty = '', reset = '' } = {}) {
  const now = get(path);
  const isFile = now.startsWith('assets/');
  return `<div class="field"><span class="label">${label}</span><div class="file">
${isFile && !font ? `<img class="now" src="${address(now)}" alt="">` : ''}<span class="name">${isFile ? esc(now.split('/').pop()) : empty}</span>
<label class="pick"><input type="file" data-file="${path}" accept="${font ? '.woff2' : '.svg,.png,.jpg,.jpeg,.webp,.avif'}" aria-label="Choose a file: ${label}"><span>Choose file</span></label>
${now !== reset ? `<button type="button" data-reset="${path}" data-to="${esc(reset)}">${reset ? 'Use original' : 'Remove'}</button>` : ''}</div></div>`;
}

const SHOW_NAMES = { button: 'Button', icon: 'Small icon', both: 'Button and small icon', hidden: 'Hidden' };

function linkRow(l, i) {
  const open = i === openLink;
  const p = `links.${i}`;
  const name = esc(l.label || 'New link');
  return `<li class="${l.show === 'hidden' ? 'is-hidden' : ''}"><div class="row"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[l.icon] ?? ''}</svg><strong>${name}</strong>
${l.show === 'hidden' ? '<span class="state">Hidden</span>' : l.featured ? '<span class="state">Highlighted</span>' : ''}
<button type="button" data-move="${i},-1" aria-label="Move ${name} up" ${i === 0 ? 'disabled' : ''}>↑</button>
<button type="button" data-move="${i},1" aria-label="Move ${name} down" ${i === config.links.length - 1 ? 'disabled' : ''}>↓</button>
<button type="button" data-open="${i}" aria-expanded="${open}" aria-label="${open ? 'Close' : 'Edit'} ${name}">${open ? 'Close' : 'Edit'}</button></div>
${open ? `<div class="details">${textField('Text', `${p}.label`)}${textField('Address', `${p}.url`, 'url', 'placeholder="https://"')}
<div class="pair">${select('Icon', `${p}.icon`, { ...named(Object.keys(ICONS)), youtube: 'YouTube', tiktok: 'TikTok', linkedin: 'LinkedIn' }, true)}${select('Show as', `${p}.show`, SHOW_NAMES, true)}</div>
<label class="check"><input type="checkbox" data-feature="${i}" ${l.featured ? 'checked' : ''}> Highlight this link</label>
${config.design === 'feelings' ? `<div class="pair">${color('Band color', `${p}.color`)}${select('Mino', `${p}.pose`, named(POSES))}</div>` : ''}
<button type="button" class="remove" data-remove="${i}">Remove link</button></div>` : ''}</li>`;
}

function look() {
  const p = `designs.${config.design}`;
  const d = config.designs[config.design];
  const own = { house: 'Night sky', face: 'Mino yellow', feelings: 'Paper' }[config.design];
  const bg = {
    design: '',
    color: color('Background color', `${p}.background.color`),
    gradient: `<div class="pair">${color('From', `${p}.background.from`)}${color('To', `${p}.background.to`)}</div>${range('Direction', `${p}.background.angle`, 360, '°')}`,
    image: file('Background image', `${p}.background.image`, { empty: 'No image yet' }),
  }[d.background.type];
  const bands = config.design === 'feelings';
  return `${select('Background', `${p}.background.type`, { design: own, color: 'One color', gradient: 'Gradient', image: 'Image' }, true)}${bg}
${select('Logo', `${p}.logo`, { onDark: 'For dark backgrounds', onLight: 'For light backgrounds' })}
<div class="pair">${color('Text', `${p}.text`)}${color('Tagline', `${p}.tagline`)}</div>
${bands ? '<p class="note" style="margin-top:14px">Band colors are set on each link.</p>' : `${select('Button style', `${p}.buttonStyle`, named(BUTTON_STYLES))}
<div class="pair">${color('Buttons', `${p}.button`)}${color('Button text (filled)', `${p}.buttonText`)}${color('Highlighted button', `${p}.accent`)}${color('Highlighted text', `${p}.accentText`)}</div>`}
${range('Corner radius', `${p}.radius`, 60, 'px')}`;
}

function draw() {
  const form = $('#fields');
  const top = form.scrollTop;
  ids = 0;
  const fontChoices = (path) => { const v = get(path); return { ...Object.fromEntries(FONTS.map((f) => [f, f])), ...(v.startsWith('assets/') ? { [v]: v.split('/').pop() } : {}) }; };
  form.innerHTML = `
<section class="block"><h2>Design</h2><p class="note">Each design keeps its own colors, so you can switch back at any time.</p>
<div class="designs" role="radiogroup" aria-label="Design">${Object.entries(DESIGNS).map(([k, t]) => `<label class="design"><input type="radio" name="design" value="${k}" data-path="design" data-redraw ${config.design === k ? 'checked' : ''}><span class="thumb" style="background-image:url('../assets/share/thumb-${k}.webp')"></span>${t}</label>`).join('')}</div></section>
<section class="block"><h2>Links</h2><p class="note">Use the arrows to change the order.</p><ul class="links">${config.links.map(linkRow).join('')}</ul><button type="button" id="add">Add a link</button></section>
<section class="block"><h2>Words</h2>${textField('Name', 'site.name')}${textField('Tagline', 'site.tagline')}${area('Short description', 'site.description')}${textField('Handle', 'site.handle')}</section>
<section class="block"><h2>Look of “${DESIGNS[config.design]}”</h2>${look()}</section>
<section class="block"><h2>Images</h2>${file('Logo for dark backgrounds', 'images.logoOnDark', { reset: 'assets/brand/logo-on-dark.svg' })}${file('Logo for light backgrounds', 'images.logoOnLight', { reset: 'assets/brand/logo-on-light.svg' })}${file('Profile picture above the logo', 'images.profile', { empty: 'Not shown' })}${file('Picture for shared links, 1200 × 630', 'images.share', { empty: 'Matches your design' })}${file('Browser tab icon', 'images.favicon', { empty: 'Mindling icon' })}</section>
<section class="block"><h2>Fonts</h2>${select('Headings and buttons', 'fonts.heading', fontChoices('fonts.heading'), true)}${file('Your own heading font (.woff2)', 'fonts.heading', { font: true, empty: 'None', reset: 'Instrument Sans' })}${select('Small text', 'fonts.text', fontChoices('fonts.text'), true)}${file('Your own small text font (.woff2)', 'fonts.text', { font: true, empty: 'None', reset: 'Instrument Sans' })}</section>
<section class="block"><h2>Movement</h2><p class="note">Visitors who ask their device for less movement never see it.</p>${toggle('Allow movement', 'motion.enabled')}${toggle('Play a short opening', 'motion.entrance')}${toggle('React to touch and pointer', 'motion.reactions')}${toggle('Small idle movement, such as blinking', 'motion.idle')}</section>`;
  form.scrollTop = top;
}

/* Preview */

const css = {};
let timer;
let turn = 0;
function preview() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (check(config).length) return;
    const stage = $('#stage');
    const mine = ++turn;
    const frame = document.createElement('iframe');
    frame.title = 'Preview of your page';
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.srcdoc = render(config, { css: { base: css.base, design: css[config.design] }, asset: address, script: '../site.js', preview: true });
    frame.addEventListener('load', () => {
      if (mine !== turn) return frame.remove();
      frame.classList.add('ready');
      for (const old of stage.querySelectorAll('iframe')) if (old !== frame) old.remove();
    });
    stage.append(frame);
    fit();
  }, 180);
}

function fit() {
  const stage = $('#stage');
  const phone = stage.dataset.size === 'phone';
  const { clientWidth: w, clientHeight: h } = stage;
  if (!w || !h) return;
  const width = phone ? 390 : 1280;
  const scale = phone ? Math.min(1, w / width, h / 700) : Math.min(1, w / width);
  const height = phone ? Math.min(844, h / scale) : Math.min(820, h / scale);
  for (const f of stage.querySelectorAll('iframe')) Object.assign(f.style, { width: `${width}px`, height: `${height}px`, transform: `scale(${scale})`, marginLeft: `${(-width * scale) / 2}px` });
}

function say(message, bad = false) {
  const el = $('#status');
  el.textContent = message;
  el.classList.toggle('bad', bad);
}

function changed() {
  const dirty = !sameAsSaved();
  const problems = check(config);
  $('#publish').disabled = busy || !dirty || problems.length > 0;
  $('#discard').disabled = busy || !dirty;
  if (!busy) {
    if (problems.length) say(problems.slice(0, 3).join('\n'), true);
    else say([dirty ? `You have changes that aren’t ${store.local ? 'saved' : 'published'} yet.` : '', ...hints(config)].filter(Boolean).join('\n'));
  }
  preview();
}

async function publish() {
  if (busy || check(config).length) return;
  busy = true;
  $('#fields').inert = true;
  changed();
  const text = asText();
  try {
    say(store.local ? 'Saving…' : 'Publishing…');
    for (const [path, f] of Object.entries(uploads)) {
      // Files stay in memory for the preview until the new site is live, but are sent once.
      if (f.sent || !text.includes(`"${path}"`)) continue;
      await store.upload(path, f.base64);
      f.sent = true;
    }
    version = await store.save(text, version);
    saved = text;
    say(store.local ? 'Saved on this computer. Push to GitHub to publish it.' : 'Published. Your site is updating, which usually takes about a minute.');
    if (!store.local) waitUntilLive(text);
  } catch (e) {
    say(e.message, true);
    busy = false;
    $('#fields').inert = false;
    $('#publish').disabled = false;
    $('#discard').disabled = false;
    return;
  }
  busy = false;
  $('#fields').inert = false;
  $('#publish').disabled = true;
  $('#discard').disabled = true;
}

async function waitUntilLive(text) {
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map((b) => b.toString(16).padStart(2, '0')).join('');
  for (let i = 0; i < 40; i++) {
    await new Promise((ok) => setTimeout(ok, 6000));
    if (saved !== text) return;
    try {
      const live = await (await fetch(`../version.json?t=${Date.now()}`, { cache: 'no-store' })).json();
      if (live.settings === hash) { if (sameAsSaved()) say('Your changes are live.'); return; }
    } catch { /* The site is being replaced. Try again. */ }
  }
  if (sameAsSaved()) say('Your changes are saved, but the site hasn’t updated yet. Check the Actions tab on GitHub.', true);
}

/* Files */

async function choose(input) {
  const path = input.dataset.file;
  const f = input.files[0];
  if (!f) return;
  const ext = f.name.split('.').pop().toLowerCase();
  const allowed = input.accept.split(',').includes(`.${ext}`);
  if (!allowed) return say(`Choose one of these file types: ${input.accept.replaceAll(',', ', ')}.`, true);
  if (f.size > 2e6) return say('This file is over 2 MB. Choose a smaller one so the page stays fast.', true);
  const bytes = new Uint8Array(await f.arrayBuffer());
  if (ext === 'svg' && /<script|\son\w+\s*=|javascript:/i.test(new TextDecoder().decode(bytes))) return say('This SVG contains code. Export it again as a plain image.', true);
  const base = f.name.slice(0, -ext.length - 1).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'file';
  const name = `assets/uploads/${base}-${Date.now().toString(36)}.${ext}`;
  const type = { svg: 'image/svg+xml', jpg: 'image/jpeg', woff2: 'font/woff2' }[ext] ?? `image/${ext}`;
  uploads[name] = { base64: toBase64(bytes), type };
  set(path, name);
  draw();
  changed();
}

/* Events */

$('#fields').addEventListener('submit', (e) => e.preventDefault());
$('#fields').addEventListener('input', (e) => {
  const el = e.target;
  const path = el.dataset.path;
  if (!path) return;
  let value = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
  if (el.type === 'color') value = value.toUpperCase();
  set(path, value);
  if (el.type === 'range') el.nextElementSibling.value = `${value}${el.dataset.unit}`;
  const partner = el.closest('.color')?.querySelector(el.type === 'color' ? 'input:not([type=color])' : 'input[type=color]');
  if (partner && /^#[0-9a-f]{6}$/i.test(value)) partner.value = value;
  if (path.endsWith('.label')) el.closest('li').querySelector('strong').textContent = value || 'New link';
  if ('redraw' in el.dataset) redrawKeepingFocus(`[data-path="${path}"]${el.type === 'radio' ? ':checked' : ''}`);
  changed();
});
$('#fields').addEventListener('change', (e) => {
  if (e.target.dataset.file) choose(e.target);
  if (e.target.dataset.feature) {
    const i = Number(e.target.dataset.feature);
    config.links.forEach((l, n) => { l.featured = n === i && e.target.checked; });
    redrawKeepingFocus(`[data-feature="${i}"]`);
    changed();
  }
});
function redrawKeepingFocus(selector) { draw(); $(selector, $('#fields'))?.focus({ preventScroll: true }); }

$('#fields').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.move) {
    const [i, by] = b.dataset.move.split(',').map(Number);
    const [l] = config.links.splice(i, 1);
    config.links.splice(i + by, 0, l);
    if (openLink === i) openLink = i + by; else if (openLink === i + by) openLink = i;
    redrawKeepingFocus(`[data-move="${i + by},${by}"]:not(:disabled), [data-move="${i + by},${-by}"]`);
  } else if (b.dataset.open) {
    openLink = openLink === Number(b.dataset.open) ? -1 : Number(b.dataset.open);
    return redrawKeepingFocus(`[data-open="${b.dataset.open}"]`);
  } else if (b.dataset.remove) {
    const i = Number(b.dataset.remove);
    if (!confirm(`Remove “${config.links[i].label || 'New link'}”?`)) return;
    config.links.splice(i, 1);
    openLink = -1;
    redrawKeepingFocus('#add');
  } else if (b.id === 'add') {
    config.links.push({ label: '', url: '', icon: 'link', show: 'button', featured: false, color: '#A99AFF', pose: 'curious' });
    openLink = config.links.length - 1;
    redrawKeepingFocus(`[data-path="links.${openLink}.label"]`);
  } else if ('reset' in b.dataset) {
    set(b.dataset.reset, b.dataset.to);
    if (b.dataset.reset.endsWith('background.image')) set(b.dataset.reset.replace('.image', '.type'), 'design');
    draw();
  } else return;
  changed();
});

$('#publish').addEventListener('click', publish);
$('#discard').addEventListener('click', () => {
  if (!confirm('Discard your unpublished changes?')) return;
  config = JSON.parse(saved);
  openLink = -1;
  draw();
  changed();
});
for (const b of document.querySelectorAll('[data-view]')) if (b.tagName === 'BUTTON') b.addEventListener('click', () => {
  $('#editor').dataset.view = b.dataset.view;
  press(b);
});
for (const b of document.querySelectorAll('.sizes button')) b.addEventListener('click', () => { $('#stage').dataset.size = b.dataset.size; press(b); fit(); });
function press(b) { for (const s of b.parentElement.children) s.setAttribute('aria-pressed', s === b); }
addEventListener('resize', fit);
addEventListener('beforeunload', (e) => { if (config && !sameAsSaved()) e.preventDefault(); });

/* Sign in */

async function start(next) {
  const [file] = await Promise.all([next.load(), ...['base', ...Object.keys(DESIGNS)].map(async (n) => { css[n] = await (await fetch(`designs/${n}.css`)).text(); })]);
  store = next;
  saved = file.text;
  version = file.version;
  config = JSON.parse(saved);
  $('#sign-in').hidden = true;
  $('#editor').hidden = false;
  if (store.local) { $('#sign-out').hidden = true; $('#history').hidden = true; $('#publish').textContent = 'Save'; }
  draw();
  changed();
}

function forget() { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); }
$('#sign-out').addEventListener('click', () => {
  if (!sameAsSaved() && !confirm('Sign out and lose your unpublished changes?')) return;
  config = undefined;
  forget();
  location.reload();
});
$('#sign-in-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const key = $('#key').value.trim();
  const button = $('button', e.target);
  button.disabled = true;
  $('#sign-in-message').textContent = '';
  try {
    await start(githubStore(key));
    ($('#remember').checked ? localStorage : sessionStorage).setItem(KEY, key);
    $('#key').value = '';
  } catch (err) { $('#sign-in-message').textContent = err.message; }
  button.disabled = false;
});

(async () => {
  if (['localhost', '127.0.0.1'].includes(location.hostname) && !new URLSearchParams(location.search).has('github')) {
    try { return await start(localStore); } catch { /* Not the local editor. Show the sign-in form. */ }
  }
  const key = sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY);
  if (key) {
    try { return await start(githubStore(key)); } catch (err) {
      if (err.status === 401) forget();
      $('#sign-in-message').textContent = err.message;
    }
  }
  $('#sign-in').hidden = false;
})();
