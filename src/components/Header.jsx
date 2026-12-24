import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import { EXTERNAL, whatsappHref } from '../engine/channels.js';
import LanguageSelect from './LanguageSelect.jsx';
import Wordmark from './Wordmark.jsx';

const NAV = ['projects', 'process', 'plans', 'contact'];

export default function Header() {
  const { t } = useI18n();
  const enabled = new Set(site.sections.filter((s) => s.enabled).map((s) => s.id));
  return (
    <header className="header">
      <a href="#main" className="header__brand"><Wordmark name={site.brand.name} /></a>
      <nav className="header__nav" aria-label={t('nav')}>
        {NAV.filter((id) => enabled.has(id)).map((id) => <a key={id} href={`#${id}`}>{t(`${id}.title`)}</a>)}
      </nav>
      <LanguageSelect />
      <a className="btn btn--small" href={whatsappHref(t('contact.whatsappText'))} {...EXTERNAL}>{t('headerCta')}</a>
    </header>
  );
}
