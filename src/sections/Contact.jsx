import { useI18n } from '../i18n/context.js';
import { EXTERNAL, getChannels } from '../engine/channels.js';
import Illustration from '../illustrations/Illustration.jsx';

export default function Contact({ id }) {
  const { t } = useI18n();
  return (
    <section id={id} className="contact">
      <div data-enter="rise">
        <h2>{t('contact.headline')}</h2>
        <p className="lead">{t('contact.subtitle')}</p>
        <ul>
          {getChannels(t).map((c) => (
            <li key={c.key}>
              <a href={c.href} {...(c.external && EXTERNAL)}><b>{t(`contact.${c.key}`)}</b><span>{c.value}</span></a>
            </li>
          ))}
        </ul>
      </div>
      <div className="contact__arch" data-enter="rise"><Illustration name="wave" /></div>
    </section>
  );
}
