import { site } from './content.js';

/** Monta o link do WhatsApp com texto pré-preenchido. */
export const whatsappHref = (text) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

/** Atributos de link que abre em nova aba. */
export const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' };

/**
 * Canais de contato (site.json → contact) com textos do idioma atual. Campo vazio oculta o canal.
 * @returns {{key: 'whatsapp'|'email'|'linkedin'|'github', href: string, value: string, external: boolean}[]}
 */
export function getChannels(t) {
  const c = site.contact;
  return [
    c.whatsapp && { key: 'whatsapp', href: whatsappHref(t('contact.whatsappText')), value: c.whatsappDisplay || `+${c.whatsapp}`, external: true },
    c.email && { key: 'email', href: `mailto:${c.email}?subject=${encodeURIComponent(t('contact.emailSubject'))}`, value: c.email, external: false },
    c.linkedin && { key: 'linkedin', href: c.linkedin, value: c.linkedin.replace(/^https?:\/\/(www\.)?/, ''), external: true },
    c.github && { key: 'github', href: c.github, value: c.github.replace(/^https?:\/\//, ''), external: true },
  ].filter(Boolean);
}
