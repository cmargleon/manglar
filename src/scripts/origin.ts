// Origen de la visita: de dónde llegó la persona y por qué página entró.
// - Se guarda una sola vez por sesión del navegador (sessionStorage); la navegación interna no lo cambia.
// - Solo datos de la URL de entrada y el dominio de la página anterior. Los identificadores de anuncio
//   (gclid, fbclid, ttclid…) solo sirven para clasificar: su valor no se guarda.
// - Se adjunta al formulario y a los mensajes prellenados de WhatsApp como «Ref: CANAL-PÁGINA».
//   Esquema de códigos documentado en docs/medicion.md (mantenerlos en sincronía).

export interface Origin {
  /** Código de canal: G, M, T, P, C, O, S, I, R, D o N (ver CHANNEL_LABELS). */
  canal: string;
  fuente: string;
  medio: string;
  campana: string;
  /** Dominio de la página externa de la que llegó (sin www). */
  referente: string;
  /** Página de entrada (solo la ruta, sin parámetros). */
  entrada: string;
}

const STORAGE_KEY = 'manglar_origen';
const WA_PREFIX = 'https://wa.me/';

export const CHANNEL_LABELS: Record<string, string> = {
  G: 'Anuncio de Google',
  M: 'Anuncio de Meta',
  T: 'Anuncio de TikTok',
  P: 'Otro anuncio',
  C: 'Correo',
  O: 'Búsqueda orgánica',
  S: 'Redes sociales',
  I: 'Asistente de IA',
  R: 'Otro sitio',
  D: 'Directo',
  N: 'No disponible',
};

const PAGE_CODES: [RegExp, string][] = [
  [/^\/$/, 'HOME'],
  [/^\/tiktok-live\//, 'LIVE'],
  [/^\/tiktok-shop\//, 'TTSHOP'],
  [/^\/gestion-shein\//, 'GSHEIN'],
  [/^\/vender-en-shein\//, 'VSHEIN'],
  [/^\/mercado-libre\//, 'MELI'],
  [/^\/blog\//, 'BLOG'],
  [/^\/nosotros\//, 'NOS'],
];

const PAID_MEDIUMS = /^(cpc|ppc|paid|paid[-_ ]?social|paid[-_ ]?search|ads?|display|cpm|cpv|banner|retargeting)$/;
const EMAIL_MEDIUMS = /^(e-?mail|correo|newsletter|mailing)$/;
const SOCIAL_MEDIUMS = /^(social|organic[-_ ]?social|social[-_ ]?organic|rrss|redes)$/;
const META_SOURCES = /^(facebook|fb|instagram|ig|meta|messenger)$/;

const AI_HOSTS = /(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|you\.com|phind\.com)$/;
const MAIL_HOSTS = /(^|\.)(mail\.google\.com|outlook\.live\.com|outlook\.office\.com|outlook\.office365\.com|mail\.yahoo\.com)$/;
const SEARCH_HOSTS = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|yahoo\.com|ecosia\.org|yandex\.[a-z.]+|baidu\.com|search\.brave\.com|startpage\.com|qwant\.com)$/;
const SOCIAL_HOSTS = /(^|\.)(facebook\.com|fb\.com|instagram\.com|tiktok\.com|linkedin\.com|lnkd\.in|t\.co|x\.com|twitter\.com|youtube\.com|youtu\.be|pinterest\.[a-z.]+|threads\.net|whatsapp\.com|wa\.me|l\.wl\.co|reddit\.com)$/;

/** Texto de la URL a valor corto y seguro: sin controles ni caracteres raros, máximo `max`. */
function clean(value: string | null | undefined, max = 60) {
  return (value ?? '')
    .normalize('NFKC')
    .replace(/[^\p{L}\p{N} _.\-+/:]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function cleanPath(pathname: string) {
  const path = pathname.replace(/[^A-Za-z0-9/_.\-~%]/g, '').slice(0, 100);
  return path.startsWith('/') ? path : '/';
}

function referrerHost(referrer: string) {
  try {
    const url = new URL(referrer);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return url.hostname.toLowerCase().replace(/^www\./, '').slice(0, 80);
  } catch {
    return '';
  }
}

function classify(params: URLSearchParams, source: string, medium: string, host: string) {
  if (params.has('gclid') || params.has('gbraid') || params.has('wbraid')) return 'G';
  if (params.has('ttclid')) return 'T';
  if (EMAIL_MEDIUMS.test(medium)) return 'C';
  if (PAID_MEDIUMS.test(medium)) {
    if (/^(google|adwords|youtube)$/.test(source)) return 'G';
    if (META_SOURCES.test(source)) return 'M';
    if (source === 'tiktok') return 'T';
    return 'P';
  }
  if (SOCIAL_MEDIUMS.test(medium)) return 'S';
  if (medium === 'organic') return 'O';
  // fbclid lo pone Meta en todos los enlaces salientes (también publicaciones sin pago): sin UTM de pago cuenta como red social.
  if (params.has('fbclid')) return 'S';
  if (source) return 'R';
  if (!host) return 'D';
  if (AI_HOSTS.test(host)) return 'I';
  if (MAIL_HOSTS.test(host)) return 'C';
  if (SEARCH_HOSTS.test(host)) return 'O';
  if (SOCIAL_HOSTS.test(host)) return 'S';
  return 'R';
}

/** Calcula el origen a partir de la página actual (solo es correcto en la página de entrada). */
function detect(): Origin {
  const { search, pathname, hostname } = window.location;
  const params = new URLSearchParams(search);
  const source = clean(params.get('utm_source'), 40).toLowerCase();
  const medium = clean(params.get('utm_medium'), 40).toLowerCase();
  const campaign = clean(params.get('utm_campaign'), 60).toLowerCase();
  let host = referrerHost(document.referrer);
  const internal = host !== '' && host === hostname.toLowerCase().replace(/^www\./, '');
  if (internal) host = '';
  const canal = internal && !source && !params.has('gclid') && !params.has('ttclid') ? 'N' : classify(params, source, medium, host);
  return { canal, fuente: source, medio: medium, campana: campaign, referente: host, entrada: cleanPath(pathname) };
}

let memory: Origin | null = null;

function read(): Origin | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<Origin>;
    if (!data || typeof data.canal !== 'string' || !CHANNEL_LABELS[data.canal]) return null;
    return {
      canal: data.canal,
      fuente: clean(data.fuente, 40),
      medio: clean(data.medio, 40),
      campana: clean(data.campana, 60),
      referente: clean(data.referente, 80),
      entrada: cleanPath(String(data.entrada ?? '/')),
    };
  } catch {
    return null;
  }
}

/** Guarda el origen la primera vez en la sesión; después lo devuelve sin cambiarlo. */
export function captureOrigin(): Origin {
  if (memory) return memory;
  memory = read();
  if (memory) return memory;
  memory = detect();
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
  } catch {
    /* modo privado o almacenamiento bloqueado: se usa el valor en memoria de esta página */
  }
  return memory;
}

export function getOrigin(): Origin {
  return memory ?? captureOrigin();
}

export function pageCode(path: string) {
  return PAGE_CODES.find(([re]) => re.test(path))?.[1] ?? 'OTRA';
}

/** Referencia corta y legible: canal-página de entrada[-campaña]. Ej.: G-LIVE, C-GSHEIN-dic26. */
export function originRef(origin = getOrigin()) {
  const campaign = origin.campana.replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 20);
  return [origin.canal, pageCode(origin.entrada), campaign].filter(Boolean).join('-');
}

/** Descripción en una línea para el aviso del formulario. */
export function originSummary(origin = getOrigin()) {
  const utm = [origin.fuente, origin.medio, origin.campana].filter(Boolean).join(' / ');
  return [
    CHANNEL_LABELS[origin.canal] ?? origin.canal,
    utm && `utm: ${utm}`,
    origin.referente && `desde ${origin.referente}`,
  ]
    .filter(Boolean)
    .join(', ');
}

const REF_LINE = /\s*Ref: [^\n]*$/;

/** Añade (o reemplaza) la línea «Ref: …» al final del mensaje prellenado. */
export function withRef(message: string) {
  return `${message.replace(REF_LINE, '')}\n\nRef: ${originRef()}`;
}

/** Devuelve el enlace de wa.me con la referencia en el texto; otros enlaces quedan igual. */
export function decorateWhatsappHref(href: string) {
  if (!href.startsWith(WA_PREFIX)) return href;
  try {
    const url = new URL(href);
    const text = url.searchParams.get('text') ?? '';
    return `${url.origin}${url.pathname}?text=${encodeURIComponent(withRef(text).trim())}`;
  } catch {
    return href;
  }
}

function decorate(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute('href') || '';
  const next = decorateWhatsappHref(href);
  if (next !== href) anchor.setAttribute('href', next);
}

/**
 * Captura el origen y añade la referencia a todos los enlaces de WhatsApp. También al momento del
 * clic, porque algunos componentes cambian el enlace con JavaScript. Sin JS los enlaces funcionan sin Ref.
 */
export function initOrigin() {
  captureOrigin();
  document.querySelectorAll<HTMLAnchorElement>(`a[href^="${WA_PREFIX}"]`).forEach(decorate);
  const onInteract = (event: Event) => {
    const anchor = (event.target as Element | null)?.closest?.<HTMLAnchorElement>(`a[href^="${WA_PREFIX}"]`);
    if (anchor) decorate(anchor);
  };
  for (const type of ['click', 'auxclick', 'contextmenu', 'focusin']) {
    document.addEventListener(type, onInteract, { capture: true });
  }
}
