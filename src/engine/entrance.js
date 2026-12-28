const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

/** Um desenho só entra depois de baixado. Um cartão com texto espera no máximo 1,5 s, para não segurar a leitura. */
function whenReady(el) {
  const images = Promise.allSettled([...el.querySelectorAll('img')].map((img) => img.decode()));
  return el.dataset.enter === 'settle' ? images : Promise.race([images, wait(1500)]);
}

/**
 * Entrada dos elementos com data-enter ("rise": texto sobe; "settle": desenho assenta), uma vez só, ao chegar na tela.
 * O movimento está em styles.css; os que chegam juntos entram em sequência.
 */
export function watchEntrances() {
  const io = new IntersectionObserver((entries) => {
    let order = 0;
    entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
      // Quem já ficou para trás (página aberta no meio) aparece direto, sem esperar a rolagem de volta.
      if (!isIntersecting && boundingClientRect.bottom > 0) return;
      if (isIntersecting) target.style.setProperty('--enter-order', Math.min(order++, 3));
      whenReady(target).then(() => target.classList.add('is-in'));
      io.unobserve(target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-enter]:not(.is-in)').forEach((el) => io.observe(el));
  return () => io.disconnect();
}
