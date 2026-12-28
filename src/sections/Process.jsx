import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import { STATIC_STORY } from '../engine/breakpoints.js';
import ScrollHint from '../components/ScrollHint.jsx';
import Construction, { MARKS } from '../illustrations/Construction.jsx';

const { steps } = site.process;
const BUILD = 0.72; // parte de cada etapa em que a obra anda; no resto ela espera a leitura
const RECEIVE = 0.5; // a entrega aparece quando a obra da etapa já tomou forma
const EASE_MS = 90; // suaviza os saltos da roda do mouse
const READ_MS = 250; // leitura por palavra (240 por minuto)
const SLACK_MS = 1500; // folga antes de concluir que a pessoa não está lendo, e sim parada

const staticStory = window.matchMedia(STATIC_STORY);
const subscribe = (cb) => {
  staticStory.addEventListener('change', cb);
  return () => staticStory.removeEventListener('change', cb);
};

/** Posição na história (0 a 4) → quadro da obra. */
function frameAt(position) {
  const step = Math.min(steps.length - 1, Math.floor(position));
  return MARKS[step] + (MARKS[step + 1] - MARKS[step]) * Math.min(1, (position - step) / BUILD);
}

/** A tela fica presa enquanto a rolagem constrói o m; o texto troca junto com a etapa da obra. */
function PinnedStory({ renderStep }) {
  const track = useRef(null);
  const panel = useRef(null);
  const art = useRef(null);
  const [step, setStep] = useState(0);
  const [received, setReceived] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    let shown = null;
    let idle = 0;
    let helped = false;
    // Parada além do tempo de ler o que está na tela: mostra como seguir. Uma vez só; quem rolou depois já entendeu.
    const watchStuck = (position, current) => {
      if (helped || position <= 0 || position >= steps.length) return;
      const [title, happens, receive] = panel.current.querySelectorAll('li')[current].children;
      const reading = [title, happens, position - current >= RECEIVE ? receive : null];
      const words = reading.reduce((sum, el) => sum + (el ? el.textContent.trim().split(/\s+/).length : 0), 0);
      idle = setTimeout(() => { helped = true; setStuck(true); }, words * READ_MS + SLACK_MS);
    };
    const tick = (now) => {
      // Preso na tela, o painel desce dentro do trilho: offsetTop é o quanto a história andou.
      const position = (panel.current.offsetTop / (track.current.clientHeight - panel.current.offsetHeight)) * steps.length;
      const current = Math.min(steps.length - 1, Math.floor(position));
      setStep(current);
      setReceived(position - current >= RECEIVE);
      panel.current.style.setProperty('--position', position);

      const target = Math.round(frameAt(position)); // para sempre em um quadro inteiro, sem fantasma entre dois
      shown ??= target;
      shown += (target - shown) * (1 - Math.exp(-(last ? now - last : 16) / EASE_MS));
      if (Math.abs(target - shown) < 0.02) shown = target;
      art.current.show(shown);
      last = now;
      raf = shown === target ? 0 : requestAnimationFrame(tick);
      if (raf) return;
      last = 0;
      watchStuck(position, current);
    };
    const wake = () => {
      clearTimeout(idle);
      setStuck(false);
      raf ||= requestAnimationFrame(tick);
    };
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, []);

  return (
    <div ref={track} className="story" style={{ '--steps': steps.length }}>
      <div ref={panel} className={`story__panel ${stuck ? 'is-stuck' : ''}`}>
        <div className="story__art"><Construction ref={art} /></div>
        <div className="story__text">
          <div className="story__bar" aria-hidden="true">
            {steps.map((s, i) => <i key={s} style={{ '--i': i }} />)}
          </div>
          <ol>
            {steps.map((s, i) => (
              <li key={s} className={`${i === step ? 'is-on' : ''}${i < step || (i === step && received) ? ' is-received' : ''}`}>
                {renderStep(s)}
              </li>
            ))}
          </ol>
        </div>
        <ScrollHint show={stuck} />
      </div>
    </div>
  );
}

export default function Process({ id }) {
  const { t } = useI18n();
  const isStatic = useSyncExternalStore(subscribe, () => staticStory.matches);

  const renderStep = (s) => (
    <>
      <h3>{t(`process.steps.${s}.title`)}</h3>
      <p>{t(`process.steps.${s}.happens`)}</p>
      <p className="story__receive"><b>{t('process.receive')}</b> {t(`process.steps.${s}.receive`)}</p>
    </>
  );

  return (
    <section id={id} className="process">
      <div className="process__head" data-enter="rise">
        <h2>{t('process.title')}</h2>
        <p className="lead">{t('process.subtitle')}</p>
      </div>
      {isStatic ? (
        <ol className="story-static">
          {steps.map((s, i) => (
            <li key={s}>
              <Construction frame={MARKS[i + 1]} />
              <div>{renderStep(s)}</div>
            </li>
          ))}
        </ol>
      ) : <PinnedStory renderStep={renderStep} />}
    </section>
  );
}
