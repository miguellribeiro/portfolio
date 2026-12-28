import { useEffect, useState } from 'react';

/** Onde a pessoa está: { section } e, quando os preços já saíram por cima da tela, { cat, plan } do último cartão que chegou ao cabeçalho. */
export function useReading(header, sections) {
  const [section, setSection] = useState('');
  const [cat, setCat] = useState('');
  const [plan, setPlan] = useState(-1);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      // Na abertura a logo pousa no cabeçalho inteiro; o resto espera a primeira rolagem.
      if (document.documentElement.dataset.splash) return;
      const edge = header.current.offsetHeight;
      setSection(sections.findLast((id) => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * 0.45) || '');
      const street = [...document.querySelectorAll('.plans__street')].find((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return top < edge && bottom > edge + 90;
      });
      const cards = street && street.querySelector('.plan__price').getBoundingClientRect().bottom < edge ? [...street.children] : [];
      const passed = cards.findLastIndex((el) => el.getBoundingClientRect().top < edge);
      setPlan(passed);
      if (passed >= 0) setCat(street.dataset.cat);
    };
    const wake = () => { raf ||= requestAnimationFrame(measure); };
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, [header, sections]);

  return { section, cat, plan };
}
