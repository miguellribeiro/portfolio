import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import { EXTERNAL, whatsappHref } from '../engine/channels.js';
import { regionPrice, useRegion, withDomainFee } from '../engine/region.js';
import Breakable from '../components/Breakable.jsx';
import RegionSelect from '../components/RegionSelect.jsx';
import Illustration from '../illustrations/Illustration.jsx';

const { categories, trust, faq, disclaimer } = site.plansConfig;

/** Um prédio da rua: a ilustração cresce com a posição do plano (plan-1 a plan-4). */
function Plan({ cat, plan, i }) {
  const { t } = useI18n();
  const [region] = useRegion();
  const { name, audience, features } = t(`plans.categories.${cat.id}.plans.${plan.id}`);
  const price = regionPrice(region, cat, plan)?.text;
  const message = t('contact.planMessage')
    .replace('{category}', t(`plans.categories.${cat.id}.label`))
    .replace('{plan}', name)
    .replace('{price}', price);
  return (
    <li className={plan.highlight ? 'plan plan--highlight' : 'plan'}>
      <Illustration name={`plan-${i + 1}`} />
      <div className="plan__sign">
        <h3>{name}</h3>
        {plan.highlight && <p className="plan__badge">{t('plans.highlight')}</p>}
        <p className="plan__price"><b>{price}</b>{t('plans.period')}</p>
        <p className="plan__audience">{audience}</p>
        <details className="plan__features">
          <summary>{t('plans.included')}</summary>
          <ul>
            {plan.inherits && <li>{t('plans.everything')}</li>}
            {features.map((f) => <li key={f}><Breakable text={f} /></li>)}
          </ul>
        </details>
        <a className="btn" href={whatsappHref(message)} aria-label={`${t('plans.cta')}: ${name}`} {...EXTERNAL}>{t('plans.cta')}</a>
      </div>
    </li>
  );
}

export default function Plans({ id }) {
  const { t } = useI18n();
  const [region] = useRegion();
  return (
    <section id={id} className="plans">
      <div className="plans__head">
        <div>
          <h2>{t('plans.title')}</h2>
          <p className="lead">{t('plans.subtitle')}</p>
        </div>
        <div className="plans__region">
          <RegionSelect />
          {region.currency !== 'BRL' && <p>{t('plans.currencyNote').replace('{currency}', region.currency)}</p>}
        </div>
      </div>

      {/* hidden: true tira a categoria da rua sem apagar planos e preços; com notice, um convite entra no lugar. */}
      {categories.filter((c) => !c.hidden).map((cat) => (
        <ul key={cat.id} className="plans__street" aria-label={t(`plans.categories.${cat.id}.label`)}>
          {cat.plans.map((p, i) => <Plan key={p.id} cat={cat} plan={p} i={i} />)}
        </ul>
      ))}
      {categories.filter((c) => c.hidden && c.notice).map((c) => {
        const notice = t(`plans.categories.${c.id}.notice`);
        return (
          <div key={c.id} className="plans__notice">
            <h3>{notice.title}</h3>
            <p>{notice.text}</p>
            <a className="btn btn--outline" href={whatsappHref(notice.message)} {...EXTERNAL}>{notice.cta}</a>
          </div>
        );
      })}

      <ul className="plans__trust" aria-label={t('plans.trustLabel')}>
        {trust.map((k) => <li key={k}>{t(`plans.trust.${k}`)}</li>)}
      </ul>

      <div className="faq">
        <div>
          <h3>{t('plans.faqTitle')}</h3>
          {disclaimer && <p className="faq__disclaimer">{t('plans.disclaimer')}</p>}
        </div>
        <div>
          {faq.map((k) => (
            <details key={k}>
              <summary>{t(`plans.faq.${k}.q`)}</summary>
              <p>{withDomainFee(t(`plans.faq.${k}.a`), region, t)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
