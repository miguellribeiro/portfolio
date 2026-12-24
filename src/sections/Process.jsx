import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import Illustration from '../illustrations/Illustration.jsx';

const { steps } = site.process;

/** O palco fica parado e a obra avança conforme a etapa que cruza o meio da tela. */
export default function Process({ id }) {
  const { t } = useI18n();
  const [current, setCurrent] = useState(0);
  const list = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(Number(e.target.dataset.step))),
      { rootMargin: '-55% 0px -44% 0px' },
    );
    [...list.current.children].forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} className="process">
      <div className="process__stage">
        {steps.map((s, i) => <Illustration key={s} name={`step-${i + 1}`} className={i === current ? 'is-on' : ''} />)}
      </div>
      <div className="process__text">
        <h2>{t('process.title')}</h2>
        <p className="lead">{t('process.subtitle')}</p>
        <ol ref={list}>
          {steps.map((s, i) => (
            <li key={s} data-step={i}>
              <h3>{t(`process.steps.${s}.title`)}</h3>
              <p>{t(`process.steps.${s}.happens`)}</p>
              <p><b>{t('process.receive')}</b> {t(`process.steps.${s}.receive`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
