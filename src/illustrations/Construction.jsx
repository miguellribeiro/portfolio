import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import sheetUrl from './construction.webp?url';
import data from './construction.json';

/* A obra é uma animação de quadros em um arquivo só: o primeiro quadro inteiro e, dos seguintes, apenas os
   pedaços que mudaram ([xFolha, yFolha, x, y, largura, altura]). Gerada por scripts/illustrations/. */
const { size: [WIDTH, HEIGHT], phases, frames } = data;

/** Quadro em que cada etapa começa; o último item é a obra pronta. */
export const MARKS = phases.reduce((marks, n) => [...marks, marks.at(-1) + n], [0]);

let sheet;
export const loadSheet = () => {
  sheet ??= (async () => {
    const img = Object.assign(new Image(), { fetchPriority: 'low', src: sheetUrl }); // depois dos desenhos das outras seções
    await img.decode();
    return img;
  })().catch((e) => { sheet = undefined; throw e; });
  return sheet;
};

/** Devolve a função que pinta o quadro `at` (com fração: mistura com o seguinte). */
function painter(canvas, img) {
  const ctx = canvas.getContext('2d');
  const base = Object.assign(document.createElement('canvas'), { width: WIDTH, height: HEIGHT });
  const baseCtx = base.getContext('2d');
  let shown = -1;
  const stamp = (target, frame) => frames[frame].forEach(([sx, sy, x, y, w, h]) => target.drawImage(img, sx, sy, w, h, x, y, w, h));
  return (at) => {
    const whole = Math.floor(at);
    if (whole < shown) shown = -1; // os pedaços só somam para a frente: para voltar, refaz desde o começo
    while (shown < whole) stamp(baseCtx, ++shown);
    ctx.drawImage(base, 0, 0);
    if (at > whole) {
      ctx.globalAlpha = at - whole;
      stamp(ctx, whole + 1);
      ctx.globalAlpha = 1;
    }
  };
}

/** Obra do m, decorativa. `frame` fixa um quadro; por ref, `show(quadro)` acompanha a rolagem. */
export default forwardRef(function Construction({ frame = 0 }, ref) {
  const canvas = useRef(null);
  const wanted = useRef(frame);
  const paint = useRef(null);

  useImperativeHandle(ref, () => ({
    show(at) {
      wanted.current = at;
      paint.current?.(at);
    },
  }), []);

  useEffect(() => {
    let alive = true;
    loadSheet().then((img) => {
      if (!alive) return;
      paint.current = painter(canvas.current, img);
      paint.current(wanted.current);
    }).catch(() => { /* sem o desenho, o texto conta a história sozinho */ });
    return () => { alive = false; };
  }, []);

  return <canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-hidden="true" />;
});
