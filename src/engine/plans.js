import { whatsappHref } from './channels.js';
import { site } from './content.js';
import { regionPrice } from './region.js';

export const visibleCategories = site.plansConfig.categories.filter((c) => !c.hidden);

/** Âncora do cartão de um plano na página. */
export const planAnchor = (cat, plan) => `${cat.id}-${plan.id}`;

/** O que identifica um plano no cartão e no cabeçalho: textos, preço na região e link com a mensagem pronta. */
export function planOffer(t, region, cat, plan) {
  const { name, audience } = t(`plans.categories.${cat.id}.plans.${plan.id}`);
  const price = regionPrice(region, cat, plan)?.text;
  const message = t('contact.planMessage')
    .replace('{category}', t(`plans.categories.${cat.id}.label`))
    .replace('{plan}', name)
    .replace('{price}', price);
  return { name, audience, price, href: whatsappHref(message) };
}
