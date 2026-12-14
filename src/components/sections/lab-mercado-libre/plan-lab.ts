// Ayudas de la sección de planes «Barra al pulgar» (PlanThumbBar), usada en /mercado-libre/,
// /gestion-shein/ y /tiktok-shop/.
// Regla vigente: se eligen uno, dos o los tres marketplaces a la vez, en cualquier orden.
import { plans, marketplaces, whatsappLink, type MarketplaceId } from '../../../data/site';

/** Los tres marketplaces, con el de la página primero (es el que viene marcado). */
export const channelsFor = (start: MarketplaceId) => [
  marketplaces.find((m) => m.id === start)!,
  ...marketplaces.filter((m) => m.id !== start),
];

export const planFor = (count: number) => plans[Math.min(3, Math.max(1, count)) - 1];

/** «A», «A y B», «A, B y C». */
export const joinNames = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} y ${names.at(-1)}`;

export const waFor = (planName: string, price: number | null, names: string[]) =>
  whatsappLink(
    `Hola, me gustaría solicitar ${price ? 'un diagnóstico' : 'una propuesta'} para el plan ${planName} (${
      names.length ? joinNames(names) : 'marketplaces por definir'
    }) de Agencia Manglar.`,
  );

// ——— Ayudas de navegador (solo se llaman desde <script>) ———

/** Casillas con data-mk: siempre queda al menos una marcada. Llama a onChange con los nombres elegidos. */
export function watchChoice(root: HTMLElement, onChange: (names: string[]) => void) {
  const boxes = Array.from(root.querySelectorAll<HTMLInputElement>('input[data-mk]'));
  const hint = root.querySelector<HTMLElement>('[data-hint]');
  const hintMessage = hint?.dataset.hint;
  const chosen = () => boxes.filter((b) => b.checked).map((b) => b.value);
  boxes.forEach((box) =>
    box.addEventListener('change', () => {
      if (!boxes.some((b) => b.checked)) {
        box.checked = true;
        if (hint && hintMessage) hint.textContent = hintMessage;
        hint?.classList.add('is-on');
        return;
      }
      hint?.classList.remove('is-on');
      if (hint && hintMessage) hint.textContent = '';
      onChange(chosen());
    }),
  );
  onChange(chosen());
  return { boxes, chosen };
}

/** Actualiza un botón de WhatsApp de plan (conserva data-track="plan_click"). */
export function setWa(a: HTMLAnchorElement, plan: { id: string; name: string; price: number | null }, names: string[]) {
  a.href = waFor(plan.name, plan.price, names);
  a.dataset.trackLabel = plan.id;
  a.dataset.planName = plan.name;
  const label = a.querySelector('[data-wa-label]');
  if (label) label.textContent = plan.price ? 'Solicitar diagnóstico' : 'Solicitar propuesta';
}
