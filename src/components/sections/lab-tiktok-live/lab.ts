// Utilidades compartidas por las variantes de /tiktok-live/ (dirección «Pantalla completa»).

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
export const motionOk = () => !reduce.matches && !saveData;

const pad = (n: number) => String(n).padStart(2, '0');
export const formatTimer = (s: number) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;

/**
 * Videos [data-ls-video]: el src se asigna al entrar en pantalla y solo se reproduce UNO a la vez
 * (el más visible). Con reduced-motion o Save-Data queda el póster.
 */
export function initVideos() {
  const w = window as unknown as { __lsVideos?: boolean };
  if (w.__lsVideos) return;
  w.__lsVideos = true;
  const videos = [...document.querySelectorAll<HTMLVideoElement>('video[data-ls-video]')];
  if (!videos.length || !motionOk()) return;
  const ratio = new Map<HTMLVideoElement, number>();
  const pick = () => {
    let best: HTMLVideoElement | null = null;
    let max = 0.3;
    ratio.forEach((r, v) => { if (r > max) { max = r; best = v; } });
    videos.forEach((v) => {
      if (v !== best) { if (!v.paused) v.pause(); return; }
      if (!v.dataset.lsLoaded) {
        v.dataset.lsLoaded = '1';
        v.src = v.dataset.src!;
        v.addEventListener('playing', () => v.classList.add('is-playing'), { once: true });
      }
      if (!document.hidden) v.play().catch(() => {});
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => ratio.set(e.target as HTMLVideoElement, e.isIntersecting ? e.intersectionRatio : 0));
      pick();
    },
    { threshold: [0, 0.3, 0.6, 0.9] },
  );
  videos.forEach((v) => io.observe(v));
}

/** Ejecuta fn(visible) cuando root entra o sale de pantalla. */
export function whileVisible(root: Element, fn: (visible: boolean) => void, threshold = 0) {
  new IntersectionObserver(([e]) => fn(e.isIntersecting), { threshold }).observe(root);
}

/** Agrega un mensaje a una lista .ls-chat y conserva solo los últimos `max`. */
export function pushChat(list: HTMLElement, name: string, msg: string, max = 3) {
  const COLORS = ['#f4a3b5', '#8fb3e8', '#f6c48a', '#9fd8b8', '#c9a7f0', '#f0a58f'];
  const li = document.createElement('li');
  li.className = 'is-in';
  const av = document.createElement('span');
  av.className = 'ls-av';
  av.style.setProperty('--c', COLORS[(name.charCodeAt(0) + name.length) % COLORS.length]);
  av.textContent = name[0];
  const txt = document.createElement('span');
  const b = document.createElement('b');
  b.textContent = name;
  txt.append(b, msg);
  li.append(av, txt);
  list.append(li);
  while (list.children.length > max) list.firstElementChild!.remove();
}

/**
 * Carrusel con progreso (conceptos escaleta, formatos y tomas):
 * [data-ls-carousel] > [data-ls-track] con tarjetas hijas, botones [data-ls-seg] y contador [data-ls-count].
 * Pone data-step en la raíz. Si las tarjetas ya no se deslizan (pantallas anchas, apiladas o en fila)
 * y la raíz lleva data-ls-stacked, el paso activo sigue al scroll vertical de la página.
 */
export function initCarousels() {
  document.querySelectorAll<HTMLElement>('[data-ls-carousel]:not([data-ls-ready])').forEach((root) => {
    root.dataset.lsReady = '1';
    const track = root.querySelector<HTMLElement>('[data-ls-track]')!;
    const items = [...track.children] as HTMLElement[];
    const segs = [...root.querySelectorAll<HTMLButtonElement>('[data-ls-seg]')];
    const count = root.querySelector<HTMLElement>('[data-ls-count]');
    const followPage = root.hasAttribute('data-ls-stacked');
    let step = -1;
    let raf = 0;

    const scrollable = () => track.scrollWidth > track.clientWidth + 4;
    const setStep = (i: number) => {
      if (i === step) return;
      step = i;
      root.dataset.step = String(i);
      items.forEach((el, k) => el.classList.toggle('is-current', k === i));
      segs.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
      if (count) count.textContent = String(i + 1);
      root.dispatchEvent(new CustomEvent('ls:step', { detail: i }));
    };
    const update = () => {
      raf = 0;
      let best = 0;
      let min = Infinity;
      if (scrollable()) {
        const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).scrollPaddingLeft || '0');
        const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
        items.forEach((el, k) => {
          const d = Math.abs(el.getBoundingClientRect().left - left);
          if (d < min) { min = d; best = k; }
        });
        if (atEnd) best = items.length - 1;
      } else if (followPage) {
        const mid = window.innerHeight * 0.5;
        items.forEach((el, k) => {
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - mid);
          if (d < min) { min = d; best = k; }
        });
      } else return;
      setStep(best);
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(update); };
    track.addEventListener('scroll', () => {
      request();
      document.dispatchEvent(new CustomEvent('ls:swipe'));
    }, { passive: true });
    if (followPage) window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    const go = (i: number) => {
      const el = items[i];
      if (!el) return;
      const behavior: ScrollBehavior = motionOk() ? 'smooth' : 'auto';
      if (scrollable()) {
        const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft || '0');
        track.scrollTo({ left: el.offsetLeft - track.offsetLeft - pad, behavior });
      } else if (followPage) el.scrollIntoView({ block: 'center', behavior });
      else setStep(i);
    };
    segs.forEach((b, k) => b.addEventListener('click', () => go(k)));
    setStep(0);
    update();
  });
}
