// Curseur trailing (lerp) + spotlight des cards. Retourne une fonction de nettoyage.
export function initUI(): () => void {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const ac = new AbortController();
  const on = <K extends keyof DocumentEventMap>(type: K, fn: (e: DocumentEventMap[K]) => void) =>
    document.addEventListener(type, fn, { signal: ac.signal, passive: true });

  // Spotlight : délégation, donc valable aussi pour les cards ajoutées plus tard
  on('pointermove', (e) => {
    const card = (e.target as Element).closest?.<HTMLElement>('.card--spotlight');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => ac.abort();

  const els = ['cursor-dot', 'cursor-halo'].map((name) => {
    const el = document.createElement('div');
    el.className = name;
    el.setAttribute('aria-hidden', 'true');
    return document.body.appendChild(el);
  });
  const [dot, halo] = els;
  const toggle = (cls: string, state: boolean) => els.forEach((el) => el.classList.toggle(cls, state));
  const place = (el: HTMLElement, x: number, y: number) => { el.style.transform = `translate3d(${x}px, ${y}px, 0)`; };

  let tx = 0, ty = 0, hx = 0, hy = 0, raf = 0, last = 0, seen = false;

  const tick = (now: number) => {
    const dt = last ? now - last : 16.7;
    last = now;
    // lerp indépendant de la fréquence d'écran (même rendu à 60 ou 144 Hz)
    const k = calm.matches ? 1 : 1 - Math.pow(0.82, dt / 16.7);
    hx += (tx - hx) * k;
    hy += (ty - hy) * k;
    place(halo, hx, hy);
    // La boucle s'arrête quand le halo a rejoint la souris
    if (Math.abs(tx - hx) + Math.abs(ty - hy) > 0.1) raf = requestAnimationFrame(tick);
    else raf = last = 0;
  };

  on('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX;
    ty = e.clientY;
    if (!seen) { hx = tx; hy = ty; seen = true; }
    root.classList.add('has-cursor');
    toggle('is-visible', true);
    place(dot, tx, ty); // le point suit sans retard
    if (!raf) raf = requestAnimationFrame(tick);
  });
  on('pointerover', (e) => toggle('is-hover',
    !!(e.target as Element).closest?.('a, button, input, select, textarea, label, summary, .clickable')));
  on('pointerout', (e) => { if (!e.relatedTarget) toggle('is-visible', false); });
  on('pointerdown', () => toggle('is-down', true));
  on('pointerup', () => toggle('is-down', false));

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    els.forEach((el) => el.remove());
    root.classList.remove('has-cursor');
  };
}

// Count-up du total, format belge en euros
export function countUp(el: HTMLElement, value: number, duration = 900): () => void {
  const fmt = new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR' });
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  let raf = requestAnimationFrame(function step(now: number) {
    const p = calm ? 1 : Math.min(Math.max((now - start) / duration, 0), 1);
    el.textContent = fmt.format(value * (1 - (1 - p) ** 3));
    if (p < 1) raf = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(raf);
}