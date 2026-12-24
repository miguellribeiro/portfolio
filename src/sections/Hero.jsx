import { useI18n } from '../i18n/context.js';
import { EXTERNAL, whatsappHref } from '../engine/channels.js';
import Illustration from '../illustrations/Illustration.jsx';

export default function Hero({ id }) {
  const { t } = useI18n();
  return (
    <section id={id} className="hero">
      <div className="hero__text">
        <h1>{t('hero.headline')}</h1>
        <p>{t('hero.subtitle')}</p>
        <div className="hero__actions">
          <a className="btn" href="#projects">{t('hero.ctaPrimary')}</a>
          <a className="btn btn--outline" href={whatsappHref(t('contact.whatsappText'))} {...EXTERNAL}>{t('hero.ctaSecondary')}</a>
        </div>
      </div>
      <div className="hero__art"><Illustration name="hero" compact="hero-mobile" priority /></div>
    </section>
  );
}
