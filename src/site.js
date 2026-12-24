// Small touches only. Every link works without this file.
(() => {
  const body = document.body;
  if (body.hasAttribute('data-preview')) {
    document.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); });
  }
  const face = document.querySelector('.face');
  if (!face || !body.classList.contains('reacts') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const look = (x, y) => {
    const box = face.getBoundingClientRect();
    const dx = x - (box.left + box.width / 2);
    const dy = y - (box.top + box.height * 0.4);
    const far = Math.hypot(dx, dy) || 1;
    const reach = Math.min(1, far / 220);
    const ux = (dx / far) * reach, uy = (dy / far) * reach;
    face.style.setProperty('--gx', `${(ux * 6.5).toFixed(2)}px`);
    face.style.setProperty('--gy', `${(uy * 13).toFixed(2)}px`);
    face.style.setProperty('--lx', `${(ux * 4).toFixed(2)}px`);
    face.style.setProperty('--ly', `${(uy * 3).toFixed(2)}px`);
  };
  const lookAt = (el) => {
    const r = el.getBoundingClientRect();
    look(r.left + r.width * 0.35, r.top + r.height / 2);
  };
  let frame = 0;
  addEventListener('pointermove', (e) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => look(e.clientX, e.clientY));
  }, { passive: true });
  addEventListener('pointerdown', (e) => {
    look(e.clientX, e.clientY);
    if (e.target.closest('a')) body.classList.add('pleased');
  }, { passive: true });
  for (const type of ['pointerup', 'pointercancel', 'pageshow']) {
    addEventListener(type, () => setTimeout(() => body.classList.remove('pleased'), 350));
  }
  document.addEventListener('focusin', (e) => { if (e.target.matches('a')) lookAt(e.target); });
})();
