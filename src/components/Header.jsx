import { useRef } from 'react';
import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import { EXTERNAL, whatsappHref } from '../engine/channels.js';
import { planAnchor, planOffer, visibleCategories } from '../engine/plans.js';
import { useRegion } from '../engine/region.js';
import { useReading } from '../engine/useReading.js';
import LanguageSelect from './LanguageSelect.jsx';
import Wordmark from './Wordmark.jsx';

const enabled = new Set(site.sections.filter((s) => s.enabled).map((s) => s.id));
const NAV = ['projects', 'process', 'plans', 'contact'].filter((id) => enabled.has(id));

/** O menu marca a seção atual e, com os preços fora da tela, vira nome e valor dos planos (no celular, só o que está sendo lido). */
export default function Header() {
  const { t } = useI18n();
  const [region] = useRegion();
  const header = useRef(null);
  const { section, cat: catId, plan } = useReading(header, NAV);
  const cat = plan >= 0 && visibleCategories.find((c) => c.id === catId);
  const offers = cat && cat.plans.map((p) => ({ ...planOffer(t, region, cat, p), id: p.id, highlight: p.highlight, anchor: planAnchor(cat, p) }));
  return (
    <header ref={header} className={cat ? 'header header--plans' : 'header'}>
      <a href="#main" className="header__brand"><Wordmark name={site.brand.name} /></a>
      {offers ? (
        <nav className="header__prices" aria-label={t('plans.title')}>
          {offers.map((o, i) => (
            <a key={o.id} href={`#${o.anchor}`} className={`${o.highlight ? 'is-highlight' : ''}${i === plan ? ' is-reading' : ''}`}>{o.name} <b>{o.price}</b></a>
          ))}
        </nav>
      ) : (
        <nav className="header__nav" aria-label={t('nav')}>
          {NAV.map((id) => <a key={id} href={`#${id}`} aria-current={id === section ? 'true' : undefined}>{t(`${id}.title`)}</a>)}
        </nav>
      )}
      <LanguageSelect />
      <a className="btn btn--small header__cta" href={whatsappHref(t('contact.whatsappText'))} {...EXTERNAL}>{t('headerCta')}</a>
      {offers && <a className="btn btn--small header__cta header__cta--plan" href={offers[plan].href} aria-label={`${t('plans.cta')}: ${offers[plan].name}`} {...EXTERNAL}>{t('plans.cta')}</a>}
    </header>
  );
}
