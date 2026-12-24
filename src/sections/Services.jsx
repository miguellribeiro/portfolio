import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import Illustration from '../illustrations/Illustration.jsx';

/** Escada de serviços. O id de cada um (site.json → services) é também o nome da ilustração. */
export default function Services({ id }) {
  const { t } = useI18n();
  return (
    <section id={id} className="services">
      <div className="services__head">
        <h2>{t('services.title')}</h2>
        <p className="lead">{t('services.subtitle')}</p>
      </div>
      {site.services.map((s) => (
        <article key={s} className={`service service--${s}`}>
          <Illustration name={s} />
          <h3>{t(`services.items.${s}.name`)}</h3>
          <p>{t(`services.items.${s}.description`)}</p>
        </article>
      ))}
    </section>
  );
}
