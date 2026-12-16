// Medición de conversiones sin datos personales.
// - Envía eventos a dataLayer (GTM), gtag (GA4) y plausible si existen en la página.

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, options?: { props?: EventParams }) => void;
    manglarTrack?: typeof track;
  }
}

export function track(event: string, params: EventParams = {}) {
  const payload = { ...params, page_path: window.location.pathname };
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...payload });
    window.gtag?.('event', event, payload);
    window.plausible?.(event, { props: payload });
  } catch {
    /* la analítica nunca debe romper la página */
  }
}

export function initAnalytics() {
  window.manglarTrack = track;

  const pageEvent = document.body.dataset.pageEvent;
  if (pageEvent) track(pageEvent);

  document.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('a, button');
    if (!target) return;

    const explicit = target.dataset.track;
    const href = target.getAttribute('href') || '';
    const label = target.dataset.trackLabel;

    const labelProps = label ? { label } : {};
    if (explicit) track(explicit, labelProps);

    // Todo clic a WhatsApp cuenta como whatsapp_click, aunque el botón tenga su propio evento
    // (cta_live_click, plan_click…). `via` dice qué evento lo acompañó. Sin datos personales.
    if (href.startsWith('https://wa.me/')) {
      if (explicit !== 'whatsapp_click') track('whatsapp_click', explicit ? { ...labelProps, via: explicit } : labelProps);
    } else if (!explicit && href.startsWith('mailto:')) {
      track('email_click', labelProps);
    }
  });
}
