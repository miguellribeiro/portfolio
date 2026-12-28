/**
 * Marcação da abertura, escrita direto no index.html para começar antes do JS (movimento em styles.css, saída em src/engine/splash.js).
 * As letras são as da logo; quem as "escreve" são os traços .pen, que revelam cada uma por máscara.
 */
import { LOGO_ANPE, LOGO_EYES, LOGO_M } from '../src/illustrations/logo.js';

const subpaths = (d) => d.match(/M[^Z]+Z/g);
const [m, earLeft, earRight] = subpaths(LOGO_M);
const [eyeLeft, eyeRight] = subpaths(LOGO_EYES);

/** Um traço da caneta: início e duração em segundos, espessura e caminho pelo meio da letra. */
const pen = (start, time, width, d) => `<path class="pen" pathLength="100" stroke-width="${width}" style="--s:${start}s;--d:${time}s" d="${d}" />`;
const pop = (name, start, d, origin = '') => `<path class="${name}" style="--s:${start}s;${origin && `transform-origin:${origin}`}" d="${d}" />`;

// Quem já viu a abertura recebe a curta. Precisa rodar antes da primeira pintura, por isso não está no JS do site.
const seen = "<script>try { if (localStorage.getItem('portfolio.seen')) document.documentElement.dataset.seen = ''; } catch { /* modo privado */ }</script>";

export const SPLASH = `${seen}
    <div class="boot" aria-hidden="true"><div class="boot__x"><svg viewBox="0 0 363.45 78" fill="currentColor">
      <defs>
        <clipPath id="boot-arch"><path d="M0 -10H56V20.5C58 24 62.5 29 62.5 40V70H0Z" /></clipPath>
        <mask id="boot-m" maskUnits="userSpaceOnUse" x="0" y="-10" width="112" height="80">
          <g clip-path="url(#boot-arch)">${pen(.1, .55, 17, 'M21 67V21.5A17.5 15.5 0 0 1 56 21.5V67')}</g>
          ${pen(.42, .46, 17, 'M56 34V21.5A17.5 15.5 0 0 1 91 21.5V67')}
        </mask>
        <mask id="boot-anpe" maskUnits="userSpaceOnUse" x="112" y="-10" width="256" height="100">
          ${pen(1.82, .32, 14, 'M169 29A22.5 22.5 0 1 0 124 29A22.5 22.5 0 1 0 169 29')}
          ${pen(2.08, .18, 14, 'M169 -8V66')}
          ${pen(2.17, .32, 14, 'M190.5 66V24.5A18 18 0 0 1 226.5 24.5V66')}
          ${pen(2.38, .18, 14, 'M248 -8V86')}
          ${pen(2.48, .32, 14, 'M248 29A22.5 22.5 0 1 1 293 29A22.5 22.5 0 1 1 248 29')}
          ${pen(2.68, .38, 14, 'M322 29H356.95A22.5 22.5 0 1 0 352 43.2')}
        </mask>
      </defs>
      <g class="boot__word">
        <g class="boot__face">
          ${pop('boot__ear', .86, earLeft, '15px 33px')}${pop('boot__ear', .96, earRight, '97px 33px')}
          <g mask="url(#boot-m)"><path d="${m}" /></g>
          <g class="boot__eyes">${pop('boot__eye', 1.14, eyeLeft)}${pop('boot__eye', 1.24, eyeRight)}</g>
        </g>
        <g mask="url(#boot-anpe)"><path d="${LOGO_ANPE}" /></g>
      </g>
    </svg></div></div>`;
