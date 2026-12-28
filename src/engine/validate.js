import { registry } from './registry.js';
import { iconUrl } from '../illustrations/icons.js';

/** Coleta todos os caminhos de chave de um objeto (ex.: "hero.title"). */
function keyPaths(obj, prefix = '') {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) return [prefix];
  return Object.keys(obj).flatMap((k) => keyPaths(obj[k], prefix ? `${prefix}.${k}` : k));
}

/**
 * Validação leve executada em desenvolvimento: avisa no console
 * sobre chaves ausentes, tipos de seção desconhecidos, etc.
 */
export function validateContent({ site, projects, messages }) {
  const warn = (...a) => console.warn('[conteúdo]', ...a);
  const base = messages[site.defaultLocale];
  if (!base) warn(`defaultLocale "${site.defaultLocale}" sem arquivo de idioma.`);

  site.locales.forEach((l) => {
    if (!messages[l.code]) warn(`Idioma "${l.code}" listado em site.json mas não importado em content.js.`);
  });

  site.sections.forEach((s) => {
    if (!registry[s.type]) warn(`Seção "${s.id}" usa type desconhecido "${s.type}".`);
  });

  // Contato (o WhatsApp é o destino de todos os botões)
  if (!/^\d{10,15}$/.test(site.contact.whatsapp)) warn('contact.whatsapp é obrigatório e deve ter só dígitos com DDI (ex.: 5512999999999).');
  ['email', 'linkedin', 'github'].forEach((k) => !site.contact[k] && warn(`contact.${k} vazio (canal oculto).`));

  // Desenhos: quatro etapas de obra e quatro prédios
  if (site.process.steps.length > 4) warn('process.steps: só há ilustração para 4 etapas.');

  // Planos e preços
  const pc = site.plansConfig;
  const regions = site.pricing.regions;
  if (pc.categories.every((c) => c.hidden)) warn('plansConfig: todas as categorias estão ocultas (hidden).');
  pc.categories.forEach((c) => {
    if (c.plans.length > 4) warn(`Categoria "${c.id}": só há ilustração para 4 planos.`);
    c.plans.forEach((p) => {
      regions.forEach((r) => {
        if (typeof r[c.priceKey]?.[p.id] !== 'number') warn(`pricing ${r.id}: preço ausente para ${c.priceKey}.${p.id}.`);
      });
      p.features.forEach((id) => !pc.features[id] && warn(`Plano "${c.id}.${p.id}": item "${id}" não existe em plansConfig.features.`));
    });
  });
  Object.entries(pc.features).forEach(([id, f]) => {
    if (!iconUrl(f.icon || id)) warn(`plansConfig.features.${id}: falta illustrations/icons/${f.icon || id}.webp.`);
  });
  if (!regions.some((r) => r.id === site.pricing.defaultRegion)) warn(`pricing.defaultRegion "${site.pricing.defaultRegion}" não existe.`);
  regions.forEach((r) => {
    try { new Intl.NumberFormat(r.locale, { style: 'currency', currency: r.currency }); } catch { warn(`pricing ${r.id}: locale/currency inválidos.`); }
    if (r.domainFee && typeof r.domainFee.amount !== 'number') warn(`pricing ${r.id}: domainFee.amount deve ser número.`);
  });

  // Projetos
  const ids = new Set();
  projects.forEach((p) => {
    if (ids.has(p.id)) warn(`Projeto duplicado: ${p.id}`);
    ids.add(p.id);
    ['id', 'tags', 'status', 'cover', 'links'].forEach((k) => {
      if (p[k] === undefined) warn(`Projeto "${p.id}" sem campo "${k}".`);
    });
  });

  if (!base) return;
  const ref = keyPaths(base);
  Object.entries(messages).forEach(([code, m]) => {
    const have = new Set(keyPaths(m));
    const need = (group, keys, obj) => keys.forEach((k) => !obj?.[k] && warn(`[${code}] ${group}.${k} ausente`));
    ref.forEach((k) => !have.has(k) && warn(`[${code}] chave ausente: ${k}`));
    need('projects.items', projects.map((p) => p.id), m.projects?.items);
    need('projects.status', projects.map((p) => p.status), m.projects?.status);
    need('services.items', site.services, m.services?.items);
    need('process.steps', site.process.steps, m.process?.steps);
    need('plans.features', Object.keys(pc.features), m.plans?.features);
    need('plans.trust', pc.trust, m.plans?.trust);
    need('plans.faq', pc.faq, m.plans?.faq);
    need('plans.region.names', regions.map((r) => r.id), m.plans?.region?.names);
    pc.categories.forEach((c) => {
      const mc = m.plans?.categories?.[c.id];
      need(`plans.categories.${c.id}.plans`, c.plans.map((p) => p.id), mc?.plans);
      if (c.hidden && c.notice) need(`plans.categories.${c.id}.notice`, ['title', 'text', 'cta', 'message'], mc?.notice);
    });
  });
}
