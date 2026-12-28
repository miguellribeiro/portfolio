import { loadSheet } from '../illustrations/Construction.jsx';
import { isLangSwitch } from '../i18n/I18nProvider.jsx';

/* Abertura: a logo é escrita no centro enquanto as imagens da página inteira baixam e depois flutua até o cabeçalho.
   Já vem tocando no index.html (scripts/splash-html.js). Da segunda visita em diante (<html data-seen>) a logo aparece pronta.
   As fases ficam em <html data-splash> ("on" → "leaving") e o visual em styles.css. */
const MAX_MS = 3500; // conexão lenta: abre assim mesmo, e o que falta segue baixando
const HOLD_MS = 90; // respiro entre a última letra e o voo

const root = document.documentElement;
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });
/** Espera o que está em movimento agora; a piscada, que se repete, não conta. */
const settled = (el) => Promise.allSettled(el.getAnimations({ subtree: true })
  .filter((a) => a.effect.getTiming().iterations === 1).map((a) => a.finished));

let boot;

/** Antes do primeiro render. Sem abertura na troca de idioma e para quem pediu menos movimento. */
export function prepareSplash() {
  boot = document.querySelector('.boot');
  if (isLangSwitch() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    boot.remove();
    return;
  }
  root.dataset.splash = 'on';
  root.style.setProperty('--reveal', '.85s'); // a página surge quando a logo já está pousando
}

/** Com a página montada (useLayoutEffect). Chama `onReveal` quando a página começa a aparecer. */
export function playSplash(onReveal) {
  if (root.dataset.splash !== 'on') return onReveal();
  let alive = true;
  let cleanup;

  (async () => {
    const images = [...document.images].map((img) => img.decode());
    const loaded = Promise.allSettled([...images, loadSheet(), document.fonts.ready]);
    await Promise.all([settled(boot), Promise.race([loaded, wait(MAX_MS)])]);
    await wait(HOLD_MS);
    if (!alive) return;

    // Escrita pronta: sem as máscaras, quem voa é a logo inteira.
    boot.querySelectorAll('[mask]').forEach((el) => el.removeAttribute('mask'));
    const from = boot.querySelector('svg').getBoundingClientRect();
    const to = document.querySelector('.header .wordmark').getBoundingClientRect();
    boot.style.setProperty('--x', `${to.left + to.width / 2 - from.left - from.width / 2}px`);
    boot.style.setProperty('--y', `${to.top + to.height / 2 - from.top - from.height / 2}px`);
    boot.style.setProperty('--k', to.width / from.width);
    const revealed = new Promise((done) => { boot.addEventListener('transitionstart', done, { once: true }); });
    root.dataset.splash = 'leaving';
    try { localStorage.setItem('portfolio.seen', '1'); } catch { /* modo privado */ }

    const landed = settled(boot);
    await Promise.race([revealed, landed]);
    if (!alive) return;
    cleanup = onReveal();
    await landed;
    boot.remove();
    delete root.dataset.splash;
  })();
  return () => { alive = false; cleanup?.(); };
}
