import { useState } from 'react';
import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import { COMPACT } from '../engine/breakpoints.js';
import { EXTERNAL, whatsappHref } from '../engine/channels.js';
import { regionPrice, useRegion, withDomainFee } from '../engine/region.js';
import Breakable from '../components/Breakable.jsx';
import RegionSelect from '../components/RegionSelect.jsx';
import Illustration from '../illustrations/Illustration.jsx';
import { iconUrl } from '../illustrations/icons.js';

const { categories, features: FEATURES, trust, faq, disclaimer } = site.plansConfig;

/** Assunto do item: num mesmo grupo, o plano maior substitui o menor (ex.: até 5 páginas → múltiplas páginas). */
const groupOf = (id) => FEATURES[id].group || id;

/** Itens que o plano traz dos anteriores, já sem os que ele substitui. */
function inherited(plans, i) {
  if (!i || !plans[i].inherits) return [];
  const own = new Set(plans[i].features.map(groupOf));
  return [...inherited(plans, i - 1), ...plans[i - 1].features].filter((id) => !own.has(groupOf(id)));
}

function Icon({ id }) {
  return <img src={iconUrl(FEATURES[id].icon || id)} width="192" height="192" alt="" decoding="async" />;
}

function Icons({ ids }) {
  return <span className="plan__icons">{ids.map((id) => <Icon key={id} id={id} />)}</span>;
}

/** Um prédio da rua: a ilustração cresce com a posição do plano (plan-1 a plan-4). */
function Plan({ cat, plan, i }) {
  const { t } = useI18n();
  const [region] = useRegion();
  // Só o estado inicial: depois quem abre e fecha é o visitante.
  const [open] = useState(() => plan.highlight || !window.matchMedia(COMPACT).matches);
  const { name, audience } = t(`plans.categories.${cat.id}.plans.${plan.id}`);
  const price = regionPrice(region, cat, plan)?.text;
  const message = t('contact.planMessage')
    .replace('{category}', t(`plans.categories.${cat.id}.label`))
    .replace('{plan}', name)
    .replace('{price}', price);
  const base = inherited(cat.plans, i);
  const [before, after] = t('plans.everything').split('{plan}');
  return (
    <li className={plan.highlight ? 'plan plan--highlight' : 'plan'} data-enter="rise">
      <Illustration name={`plan-${i + 1}`} className="plan__art" />
      <div>
        <h3>{name}</h3>
        {plan.highlight && <p className="plan__badge">{t('plans.highlight')}</p>}
        <p className="plan__price"><b>{price}</b>{t('plans.period')}</p>
        <p className="plan__audience">{audience}</p>
      </div>
      <details className="plan__features" open={open}>
        <summary><span>{t('plans.included')}</span><Icons ids={plan.features} /></summary>
        {base.length > 0 && (
          <p className="plan__base">
            <span>{before}<b>{t(`plans.categories.${cat.id}.plans.${cat.plans[i - 1].id}.name`)}</b>{after}</span>
            <Icons ids={base} />
          </p>
        )}
        <ul>
          {plan.features.map((id) => {
            const { title, detail } = t(`plans.features.${id}`);
            return (
              <li key={id} className={`feature feature--${FEATURES[id].theme}`}>
                <span className="feature__tile"><Icon id={id} /></span>
                <span><b>{title}</b>{detail && <small><Breakable text={detail} /></small>}</span>
              </li>
            );
          })}
        </ul>
      </details>
      <a className="btn" href={whatsappHref(message)} aria-label={`${t('plans.cta')}: ${name}`} {...EXTERNAL}>{t('plans.cta')}</a>
    </li>
  );
}

export default function Plans({ id }) {
  const { t } = useI18n();
  const [region] = useRegion();
  return (
    <section id={id} className="plans">
      <div className="plans__head" data-enter="rise">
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
          <div key={c.id} className="plans__notice" data-enter="rise">
            <h3>{notice.title}</h3>
            <p>{notice.text}</p>
            <a className="btn btn--outline" href={whatsappHref(notice.message)} {...EXTERNAL}>{notice.cta}</a>
          </div>
        );
      })}

      <ul className="plans__trust" data-enter="rise" aria-label={t('plans.trustLabel')}>
        {trust.map((k) => <li key={k}>{t(`plans.trust.${k}`)}</li>)}
      </ul>

      <div className="faq" data-enter="rise">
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
