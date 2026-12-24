// Shared by the build (Node) and the admin page (browser): it checks the settings
// and turns them into HTML, so the admin preview always matches the real site.

export const DESIGNS = {
  face: 'The face',
  house: 'The house',
  feelings: 'The feelings',
};

export const POSES = ['curious', 'thinking', 'delighted', 'worried', 'sleepy', 'reading', 'searching', 'inbox'];
export const FONTS = ['Instrument Sans', 'DM Mono', 'System'];
export const BUTTON_STYLES = ['filled', 'outline', 'soft'];
export const BACKGROUNDS = ['design', 'color', 'gradient', 'image'];
export const SHOW = ['button', 'icon', 'both', 'hidden'];

const fill = (d) => `<path fill="currentColor" d="${d}"/>`;
const line = (body) => `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;

export const ICONS = {
  youtube: fill('M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'),
  tiktok: fill('M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'),
  instagram: line('<rect x="1.6" y="1.6" width="20.8" height="20.8" rx="6"/><circle cx="12" cy="12" r="4.9"/>') + '<circle cx="17.9" cy="6.1" r="1.4" fill="currentColor"/>',
  facebook: fill('M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'),
  x: fill('M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z'),
  linkedin: fill('M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'),
  spotify: fill('M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z'),
  discord: fill('M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z'),
  email: line('<rect x="1.6" y="4" width="20.8" height="16" rx="3.5"/><path d="m2.6 6.6 9.4 7 9.4-7"/>'),
  website: line('<circle cx="12" cy="12" r="10.2"/><path d="M1.8 12h20.4M12 1.8c6 6.6 6 13.8 0 20.4M12 1.8c-6 6.6-6 13.8 0 20.4"/>'),
  play: fill('M6 2.7v18.6c0 1.2 1.3 1.9 2.3 1.3l14.4-9.3c.9-.6.9-2 0-2.6L8.3 1.4C7.300.8 6 1.500 6 2.700z'),
  star: fill('M12 .6Q13.800 10.200 23.400 12Q13.800 13.800 12 23.400Q10.200 13.800.6 12Q10.200 10.200 12 .6z'),
  link: line('<path d="M9.800 14.200a5 5 0 0 0 7.100 0l4-4a5 5 0 0 0-7.100-7.100l-1.500 1.500M14.200 9.800a5 5 0 0 0-7.100 0l-4 4a5 5 0 0 0 7.100 7.100l1.500-1.500"/>'),
};

const HEX = /^#[0-9a-f]{6}$/i;
const LOCAL_FILE = /^assets\/(?:[\w-]+\/)*[\w-]+(?:\.[\w-]+)*\.(?:svg|png|jpe?g|webp|avif|ico|woff2)$/i;
const isImage = (v) => LOCAL_FILE.test(v) && !/\.woff2$/i.test(v);
const isFont = (v) => LOCAL_FILE.test(v) && /\.woff2$/i.test(v);

export function isSafeUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:', 'mailto:', 'tel:'].includes(url.protocol);
  } catch {
    return false;
  }
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const readable = (bg) => (contrast(bg, '#10141E') >= contrast(bg, '#FAF9F5') ? '#10141E' : '#FAF9F5');

/** Returns a list of problems in plain language. An empty list means the settings are fine. */
export function check(config) {
  const problems = [];
  const need = (ok, message) => ok || problems.push(message);
  const text = (v) => typeof v === 'string' && v.trim() !== '';
  const c = config ?? {};

  need(Object.hasOwn(DESIGNS, c.design), `"design" must be one of: ${Object.keys(DESIGNS).join(', ')}.`);
  need(text(c.site?.name), 'The name is empty.');
  need(/^https:\/\//.test(c.site?.url ?? '') && isSafeUrl(c.site.url), 'The site address must start with https://.');
  need(/^[\w.-]+\/[\w.-]+$/.test(c.github?.repository ?? ''), '"github.repository" must look like owner/repository.');
  need(/^[\w./-]+$/.test(c.github?.branch ?? ''), '"github.branch" is missing.');
  for (const key of ['tagline', 'description', 'handle']) need(typeof c.site?.[key] === 'string', `"site.${key}" must be text (it can be empty).`);

  for (const key of ['logoOnDark', 'logoOnLight']) need(isImage(c.images?.[key] ?? ''), `The ${key === 'logoOnDark' ? 'logo for dark backgrounds' : 'logo for light backgrounds'} must be an image inside assets/.`);
  for (const key of ['profile', 'favicon', 'share']) {
    const v = c.images?.[key] ?? '';
    need(v === '' || isImage(v), `"images.${key}" must be empty or an image inside assets/.`);
  }
  for (const key of ['heading', 'text']) {
    const v = c.fonts?.[key] ?? '';
    need(FONTS.includes(v) || isFont(v), `The ${key} font must be ${FONTS.join(', ')} or a .woff2 file inside assets/.`);
  }

  need(Array.isArray(c.links), '"links" must be a list.');
  for (const [i, l] of (Array.isArray(c.links) ? c.links : []).entries()) {
    const name = text(l?.label) ? `"${l.label}"` : `Link ${i + 1}`;
    need(SHOW.includes(l?.show), `${name}: "show" must be one of: ${SHOW.join(', ')}.`);
    need(Object.hasOwn(ICONS, l?.icon ?? ''), `${name}: unknown icon "${l?.icon}".`);
    need(HEX.test(l?.color ?? ''), `${name}: the color must look like #A99AFF.`);
    need(POSES.includes(l?.pose), `${name}: unknown Mino pose "${l?.pose}".`);
    if (l?.show === 'hidden') continue;
    need(text(l?.label), `Link ${i + 1} has no text.`);
    need(isSafeUrl(l?.url), `${name} needs a full address, such as https://example.com or mailto:you@example.com.`);
  }

  for (const [key, title] of Object.entries(DESIGNS)) {
    const d = c.designs?.[key];
    if (!d) { problems.push(`Settings for "${title}" are missing.`); continue; }
    for (const k of ['text', 'tagline', 'accent', 'accentText', 'button', 'buttonText']) need(HEX.test(d[k] ?? ''), `${title}: "${k}" must be a color like #FFD83D.`);
    need(['onDark', 'onLight'].includes(d.logo), `${title}: "logo" must be onDark or onLight.`);
    need(BUTTON_STYLES.includes(d.buttonStyle), `${title}: unknown button style.`);
    need(Number.isFinite(d.radius) && d.radius >= 0 && d.radius <= 60, `${title}: corner radius must be between 0 and 60.`);
    const b = d.background ?? {};
    need(BACKGROUNDS.includes(b.type), `${title}: unknown background type.`);
    for (const k of ['color', 'from', 'to']) need(HEX.test(b[k] ?? ''), `${title}: background "${k}" must be a color like #FFD83D.`);
    need(Number.isFinite(b.angle) && b.angle >= 0 && b.angle <= 360, `${title}: gradient angle must be between 0 and 360.`);
    need((b.image ?? '') === '' ? b.type !== 'image' : isImage(b.image), `${title}: choose a background image.`);
  }
  return problems;
}

/** Gentle hints: the site still works, but some text may be hard to read. */
export function hints(config) {
  const d = config.designs[config.design];
  const out = [];
  const low = (a, b) => HEX.test(a) && HEX.test(b) && contrast(a, b) < 4.5;
  if (config.design !== 'feelings') {
    if (low(d.accent, d.accentText)) out.push('The highlighted button text is hard to read on its color.');
    if (d.buttonStyle === 'filled' && low(d.button, d.buttonText)) out.push('The button text is hard to read on its color.');
  }
  const solid = d.background.type === 'color' ? d.background.color
    : d.background.type === 'design' && config.design !== 'house' ? { face: '#FFD83D', feelings: '#FAF9F5' }[config.design] : null;
  if (solid && low(solid, d.text)) out.push('The text is hard to read on this background.');
  if (!config.links.some((l) => l.show !== 'hidden')) out.push('All links are hidden, so the page is empty.');
  return out;
}

export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const FONT_FILES = {
  'Instrument Sans': [['assets/fonts/InstrumentSans-Regular.woff2', 400], ['assets/fonts/InstrumentSans-Bold.woff2', 700]],
  'DM Mono': [['assets/fonts/DMMono-Regular.woff2', '400 700']],
};

function fontCss(config, asset) {
  const faces = [];
  const preload = new Set();
  const stack = (choice, role) => {
    const system = 'system-ui, sans-serif';
    if (choice === 'System') return system;
    const files = FONT_FILES[choice] ?? [[choice, '100 900']];
    const family = FONT_FILES[choice] ? choice : `Custom ${role}`;
    for (const [file, weight] of files) {
      const face = `@font-face{font-family:"${family}";src:url("${asset(file)}") format("woff2");font-weight:${weight};font-display:swap}`;
      if (!faces.includes(face)) faces.push(face);
      preload.add(file);
    }
    return `"${family}", ${system}`;
  };
  const heading = stack(config.fonts.heading, 'heading');
  const body = stack(config.fonts.text, 'text');
  return { css: `${faces.join('')}:root{--font-heading:${heading};--font-text:${body}}`, preload: [...preload] };
}

function variables(config, asset) {
  const d = config.designs[config.design];
  const b = d.background;
  const custom = {
    color: b.color,
    gradient: `linear-gradient(${b.angle}deg, ${b.from}, ${b.to})`,
    image: `url("${asset(b.image)}") center / cover no-repeat`,
  }[b.type];
  return `:root{--text:${d.text};--tagline:${d.tagline};--accent:${d.accent};--accent-text:${d.accentText};--button:${d.button};--button-text:${d.buttonText};--radius:${d.radius}px${custom ? `;--background:${custom}` : ''}}`;
}

// Eyes, cheeks and mouth keep the exact shapes of Mino's approved face.
const FACE = `<svg class="face" viewBox="62 128 150 80" aria-hidden="true">
<g fill="#FF8556" opacity=".65"><ellipse cx="85" cy="194" rx="13" ry="5.5"/><ellipse cx="189" cy="194" rx="13" ry="5.500"/></g>
<g class="look"><g class="open"><g class="eye"><path fill="#10141E" d="M103 133.500C112.300 133.500 118.500 143.190 118.500 159C118.500 174.810 112.300 184.500 103 184.500C93.700 184.500 87.500 174.810 87.500 159C87.500 143.190 93.700 133.500 103 133.500Z"/><ellipse class="glint" cx="101" cy="159" rx="4.400" ry="6" fill="#FAF9F5"/></g>
<g class="eye"><path fill="#10141E" d="M171 133.500C180.300 133.500 186.500 143.190 186.500 159C186.500 174.810 180.300 184.500 171 184.500C161.700 184.500 155.500 174.810 155.500 159C155.500 143.190 161.700 133.500 171 133.500Z"/><ellipse class="glint" cx="169" cy="159" rx="4.400" ry="6" fill="#FAF9F5"/></g></g>
<path class="happy" d="M89 166q14 -26 28 0M157 166q14 -26 28 0" stroke="#10141E" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
<path class="mouth" d="M126 194q11 12 22 0" stroke="#10141E" stroke-width="4.800" stroke-linecap="round" fill="none"/></svg>`;

function nightSky() {
  // A fixed seed keeps the stars in the same place on every build.
  let s = 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let dots = '';
  for (let i = 0; i < 90; i++) {
    const x = r() * 100, y = r() * 100;
    if (x > 18 && x < 82 && y > 6 && y < 34) continue;
    dots += `<circle cx="${x.toFixed(1)}%" cy="${y.toFixed(1)}%" r="${(0.6 + r() * 0.9).toFixed(1)}" opacity="${(0.35 + r() * 0.6).toFixed(2)}"/>`;
  }
  const spark = [[9, 40, 0.42], [88, 30, 0.5], [79, 66, 0.34], [17, 74, 0.3]]
    .map(([x, y, k]) => `<svg x="${x}%" y="${y}%" overflow="visible"><path class="spark" transform="scale(${k})" d="M0 -20Q3 -3 17 0Q3 3 0 20Q-3 3 -17 0Q-3 -3 0 -20Z"/></svg>`).join('');
  return `<svg class="stars" fill="#FFE9A0" aria-hidden="true">${dots}${spark}</svg>`;
}

function scene(config, asset) {
  if (config.design === 'face') return FACE;
  if (config.design !== 'house') return '';
  const own = config.designs.house.background.type === 'design';
  return `<div class="scene" aria-hidden="true">${own ? `<div class="city" style="background-image:url('${asset('assets/brand/city.webp')}')"></div>` : ''}
<img class="mino" src="${asset('assets/mino/reading.svg')}" alt="" width="640" height="540">
<svg class="roof" viewBox="0 0 390 124"><path d="M144 0H246V90H144Z" fill="#1E2A5C"/><path d="M212 0H246V90H212Z" fill="#10183A"/><path d="M158 24h26v7h-26zM176 36h20v6h-20z" fill="#33427F"/><rect x="134" y="-2" width="122" height="13" rx="3" fill="#6F82C4"/><path d="M0 116 195 52 390 116V125H0Z" fill="#111A3B"/><path d="M-4 118 195 52 394 118" fill="none" stroke="#46559C" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
}

function linkItem(link, i, config, asset) {
  const feelings = config.design === 'feelings';
  const style = feelings ? ` style="--band:${link.color};--on-band:${readable(link.color)};--i:${i}"` : ` style="--i:${i}"`;
  const mino = feelings ? `<i class="spot"><img class="mino" src="${asset(`assets/mino/${link.pose}.svg`)}" alt="" width="640" height="540"></i>` : '';
  return `<li${style}><a class="link${link.featured ? ' featured' : ''}" href="${esc(link.url)}" rel="me noopener">${icon(link.icon)}<span>${esc(link.label)}</span>${mino}</a></li>`;
}

/**
 * Renders the page.
 * css: { base, design }, asset: turns a path from the settings into an address, preview: used by the admin page.
 */
export function render(config, { css, asset = (p) => p, script = 'site.js', preview = false } = {}) {
  const { site, images, motion } = config;
  const d = config.designs[config.design];
  const font = fontCss(config, asset);
  const buttons = config.links.filter((l) => ['button', 'both'].includes(l.show));
  const icons = config.links.filter((l) => ['icon', 'both'].includes(l.show));
  const absolute = (p) => new URL(p, site.url).href;
  const share = images.share || `assets/share/${config.design}.png`;
  const title = site.tagline ? `${site.name} | ${site.tagline}` : site.name;
  const flags = Object.entries({
    moves: motion.enabled,
    entrance: motion.enabled && motion.entrance && !preview,
    reacts: motion.enabled && motion.reactions,
    idles: motion.enabled && motion.idle,
  }).filter(([, on]) => on).map(([k]) => k);
  const theme = d.background.type === 'color' ? d.background.color : { house: '#0A0F22', face: '#FFD83D', feelings: '#FAF9F5' }[config.design];
  const favicon = images.favicon
    ? `<link rel="icon" href="${asset(images.favicon)}">`
    : `<link rel="icon" href="${asset('assets/icons/favicon.ico')}" sizes="48x48">\n<link rel="icon" href="${asset('assets/icons/favicon.svg')}" type="image/svg+xml">`;

  return `<!doctype html>
<html lang="${esc(site.language || 'en')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${preview ? '' : `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; font-src 'self'; script-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'">
`}<title>${esc(title)}</title>
<meta name="description" content="${esc(site.description)}">
<link rel="canonical" href="${esc(site.url)}">
<meta name="theme-color" content="${theme}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:url" content="${esc(site.url)}">
<meta property="og:image" content="${esc(absolute(share))}">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
${favicon}
<link rel="apple-touch-icon" href="${asset('assets/icons/apple-touch-icon.png')}">
${preview ? '' : '<link rel="manifest" href="site.webmanifest">\n'}${font.preload.map((f) => `<link rel="preload" href="${asset(f)}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<style>${font.css}${variables(config, asset)}
${css.base}
${css.design}</style>
<script src="${script}" defer></script>
</head>
<body class="design-${config.design} ${flags.join(' ')}" data-buttons="${d.buttonStyle}" data-background="${d.background.type}"${preview ? ' data-preview' : ''}>
${config.design === 'house' && d.background.type === 'design' ? nightSky() : ''}<main>
<header>
${images.profile ? `<img class="profile" src="${asset(images.profile)}" alt="" width="72" height="72">\n` : ''}<h1><img class="logo" src="${asset(d.logo === 'onDark' ? images.logoOnDark : images.logoOnLight)}" alt="${esc(site.name)}" width="662" height="180"></h1>
</header>
${scene(config, asset)}
${site.tagline ? `<p class="tagline">${esc(site.tagline).replace(/\. (?=\S)/, '. <wbr>')}</p>` : ''}
<nav aria-label="Links"><ul class="links">
${buttons.map((l, i) => linkItem(l, i, config, asset)).join('\n')}
</ul></nav>
<footer>
${site.description ? `<p class="description">${esc(site.description)}</p>\n` : ''}${icons.length ? `<ul class="icons">${icons.map((l) => `<li><a href="${esc(l.url)}" rel="me noopener" aria-label="${esc(l.label)}">${icon(l.icon)}</a></li>`).join('')}</ul>\n` : ''}${site.handle ? `<p class="handle">${esc(site.handle)}</p>` : ''}
</footer>
</main>
</body>
</html>
`;
}
