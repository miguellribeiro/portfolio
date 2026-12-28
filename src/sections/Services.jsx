import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import Illustration from '../illustrations/Illustration.jsx';

/** Um prédio: dois cômodos sobre a fundação (segurança). O id de cada serviço (site.json → services) é também o nome da ilustração. */
export default function Services({ id }) {
  const { t } = useI18n();
  return (
    <section id={id} className="services">
      <div className="services__head" data-enter="rise">
        <h2>{t('services.title')}</h2>
        <p className="lead">{t('services.subtitle')}</p>
      </div>
      {site.services.map((s) => (
        <article key={s} className={`service service--${s}`}>
          <div className="service__text">
            <h3 data-enter="rise">{t(`services.items.${s}.name`)}</h3>
            <ul data-enter="rise">
              {t(`services.items.${s}.points`).map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
          <div className="service__art" data-enter="settle"><Illustration name={s} /></div>
        </article>
      ))}
    </section>
  );
}
