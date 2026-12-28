import { useI18n } from '../i18n/context.js';

const touch = window.matchMedia('(pointer: coarse)').matches;

/** Dica de rolagem no pé da tela: o dedo faz o gesto (no computador, a roda do mouse). Só ilustra; o texto da página já está todo no HTML. */
export default function ScrollHint({ show }) {
  const { t } = useI18n();
  return (
    <div className={`hint ${show ? 'is-on' : ''}`} aria-hidden="true">
      {touch ? (
        <svg className="hint__hand" viewBox="0 0 48 56" fill="none" stroke="currentColor" strokeLinecap="round">
          <circle className="hint__tap" cx="19.5" cy="8" r="6.5" strokeWidth="2" />
          <path strokeWidth="9" d="M19.5 8V40" />
          <path strokeWidth="8" d="M29.5 26V40M39 28.5V40M8 33L18 44" />
          <path fill="currentColor" stroke="none" d="M15 38H43V43A12 12 0 0 1 31 55H27A12 12 0 0 1 15 43Z" />
        </svg>
      ) : (
        <svg className="hint__mouse" viewBox="0 0 28 44" fill="none" stroke="currentColor" strokeLinecap="round">
          <rect x="1.5" y="1.5" width="25" height="41" rx="12.5" strokeWidth="3" />
          <path className="hint__wheel" strokeWidth="4" d="M14 11V15" />
        </svg>
      )}
      <span>{t(touch ? 'process.hint.touch' : 'process.hint.mouse')}</span>
    </div>
  );
}
