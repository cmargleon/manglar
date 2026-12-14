// Reproducción de video compartida por las variantes de galería.
// Los <video> llegan con preload="none" y <source data-src>: solo se cargan
// cuando una variante los necesita. Sin reproducción con reduced-motion o Save-Data.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

export const motionOk = () => !reduce.matches && !saveData;

export function prime(video: HTMLVideoElement) {
  if (video.dataset.primed) return;
  video.dataset.primed = '1';
  video.querySelectorAll<HTMLSourceElement>('source[data-src]').forEach((s) => {
    s.src = s.dataset.src!;
  });
  video.addEventListener('playing', () => video.closest('.lab-media')?.classList.add('is-playing'));
  video.addEventListener('pause', () => video.closest('.lab-media')?.classList.remove('is-playing'));
  video.load();
}

export function play(video: HTMLVideoElement | null | undefined) {
  if (!video || !motionOk()) return;
  prime(video);
  video.play().catch(() => {});
}

export function pause(video: HTMLVideoElement | null | undefined) {
  if (video && !video.paused) video.pause();
}

/** Reproduce los videos [data-lab-auto] dentro de root mientras estén a la vista. */
export function autoplayInView(root: ParentNode, threshold = 0.45) {
  const videos = root.querySelectorAll<HTMLVideoElement>('video[data-lab-auto]');
  if (!videos.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting && !document.hidden) play(v);
        else pause(v);
      }
    },
    { threshold },
  );
  videos.forEach((v) => io.observe(v));
}
