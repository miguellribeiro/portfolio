import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import { COMPACT } from '../engine/breakpoints.js';
import { useMedia } from '../engine/useMedia.js';
import { EXTERNAL, whatsappHref } from '../engine/channels.js';
import { planAnchor, planOffer, visibleCategories } from '../engine/plans.js';
import { useRegion, withDomainFee } from '../engine/region.js';
import Breakable from '../components/Breakable.jsx';
import RegionSelect from '../components/RegionSelect.jsx';
import Illustration from '../illustrations/Illustration.jsx';
import { iconUrl } from '../illustrations/icons.js';

const { categories, features: FEATURES, trust, faq, disclaimer } = site.plansConfig;

/** Mesma sequência de assuntos, e de cores, em todos os planos: a lista se lê de uma coluna para a outra. */
const THEMES = ['site', 'shop', 'care', 'web'];
const byTheme = (ids) => [...ids].sort((a, b) => THEMES.indexOf(FEATURES[a].theme) - THEMES.indexOf(FEATURES[b].theme));

function Icon({ id }) {
  return <img src={iconUrl(FEATURES[id].icon || id)} width="192" height="192" alt="" decoding="async" />;
}

function Features({ ids }) {
  const { t } = useI18n();
  return (
    <ul className="plan__list">
      {ids.map((id, i) => {
        const { title, detail } = t(`plans.features.${id}`);
        return (
          // O último ocupa as linhas que sobram: um texto longo não abre vão na coluna ao lado.
          <li key={id} className={`feature feature--${FEATURES[id].theme}`} style={i === ids.length - 1 ? { gridRow: `${i + 1} / -1` } : undefined}>
            <span className="feature__tile"><Icon id={id} /></span>
            <span><b>{title}</b>{detail && <small><Breakable text={detail} /></small>}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Um prédio da rua: a ilustração cresce com a posição do plano (plan-1 a plan-4). */
function Plan({ cat, plan, i }) {
  const { t } = useI18n();
  const [region] = useRegion();
  const compact = useMedia(COMPACT);
  const { name, audience, price, href } = planOffer(t, region, cat, plan);
  const ids = byTheme(plan.features);
  const [before, after] = t('plans.everything').split('{plan}');
  const base = i > 0 && plan.inherits && (
    <>{before}<b>{t(`plans.categories.${cat.id}.plans.${cat.plans[i - 1].id}.name`)}</b>{after}</>
  );
  return (
    <li id={planAnchor(cat, plan)} className={plan.highlight ? 'plan plan--highlight' : 'plan'} data-enter="rise">
      <Illustration name={`plan-${i + 1}`} className="plan__art" />
      <div className="plan__id">
        <h3>{name}</h3>
        {plan.highlight && <p className="plan__badge">{t('plans.highlight')}</p>}
        <p className="plan__price"><b>{price}</b>{t('plans.period')}</p>
        <p className="plan__audience">{audience}</p>
      </div>
      {compact ? (
        <details className="plan__features" open={plan.highlight}>
          <summary><span>{t('plans.included')}</span><span className="plan__icons">{ids.map((id) => <Icon key={id} id={id} />)}</span></summary>
          {base && <p className="plan__intro">{base}</p>}
          <Features ids={ids} />
        </details>
      ) : (
        <>
          <p className="plan__intro">{base || t('plans.included')}</p>
          <Features ids={ids} />
        </>
      )}
      <a className="btn" href={href} aria-label={`${t('plans.cta')}: ${name}`} {...EXTERNAL}>{t('plans.cta')}</a>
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
      {visibleCategories.map((cat) => (
        <ul key={cat.id} data-cat={cat.id} className="plans__street" style={{ '--rows': Math.max(...cat.plans.map((p) => p.features.length)) }} aria-label={t(`plans.categories.${cat.id}.label`)}>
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
