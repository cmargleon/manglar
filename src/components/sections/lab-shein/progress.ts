// Avance de scroll compartido por las variantes de lab-shein. Se inicia solo al importarlo.
//
//   data-ls-p="pin"    → --p va de 0 a 1 mientras el hijo sticky recorre a su padre.
//   data-ls-p="enter"  → --p va de 0 a 1 mientras el bloque sube desde el borde inferior hasta el 30% del viewport.
//   data-ls-p="view"   → --p va de 0 a 1 durante todo el paso del bloque por el viewport.
//   data-ls-steps="N"  → además escribe data-step (0…N-1).
//   data-ls-in         → recibe la clase .ls-in la primera vez que entra en pantalla.
//
// Con prefers-reduced-motion no se escribe --p (el CSS de cada variante muestra su estado final).

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function measure(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  switch (el.dataset.lsP) {
    case 'pin':
      return clamp(-r.top / Math.max(1, r.height - vh));
    case 'enter':
      return clamp((vh - r.top) / (vh * 0.7));
    default:
      return clamp((vh - r.top) / (vh + r.height));
  }
}

function write(el: HTMLElement) {
  const p = measure(el);
  el.style.setProperty('--p', p.toFixed(4));
  const steps = Number(el.dataset.lsSteps);
  if (steps) {
    const step = String(Math.min(steps - 1, Math.floor(p * steps)));
    if (el.dataset.step !== step) el.dataset.step = step;
  }
}

function init() {
  // Entradas de una sola vez
  const once = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('ls-in');
        once.unobserve(e.target);
      }
    },
    { threshold: 0.25 },
  );
  document.querySelectorAll('[data-ls-in]').forEach((el) => once.observe(el));

  const tracked = [...document.querySelectorAll<HTMLElement>('[data-ls-p]')];
  if (!tracked.length || reduce.matches) return;

  const active = new Set<HTMLElement>();
  let queued = false;
  const tick = () => {
    queued = false;
    active.forEach(write);
  };
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) active.add(el);
      else active.delete(el);
      write(el);
    }
  });
  tracked.forEach((el) => io.observe(el));
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
}

init();
