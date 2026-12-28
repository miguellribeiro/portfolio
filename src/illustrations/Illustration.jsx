import { COMPACT, PHONE } from '../engine/breakpoints.js';

const FILES = import.meta.glob('./*.webp', { eager: true, import: 'default', query: '?url' });

/** Tamanho real de cada arquivo: reserva o espaço antes de carregar (sem CLS). Gerados por scripts/illustrations/. */
const SIZES = {
  hero: [1760, 1280],
  'hero-mobile': [1080, 960],
  frontend: [1020, 850],
  backend: [1020, 850],
  security: [1020, 850],
  'plan-1': [840, 700],
  'plan-2': [840, 700],
  'plan-3': [840, 700],
  'plan-4': [840, 700],
  wave: [1500, 1250],
  'frontend-sm': [660, 550],
  'backend-sm': [660, 550],
  'security-sm': [660, 550],
  'plan-1-sm': [540, 450],
  'plan-2-sm': [540, 450],
  'plan-3-sm': [540, 450],
  'plan-4-sm': [540, 450],
};

const file = (name) => ({ src: FILES[`./${name}.webp`], width: SIZES[name][0], height: SIZES[name][1] });

/**
 * Ilustração decorativa (alt vazio) com fundo transparente. O enquadramento fica no CSS (--art-* em tokens.css).
 * `compact`: outra composição para telas de até 900px. `priority`: primeira dobra, baixa antes das outras.
 * Se existir <nome>-sm.webp, o celular recebe essa versão. Sem loading="lazy": tudo baixa na abertura (engine/splash.js).
 */
export default function Illustration({ name, compact, priority, className }) {
  const small = compact || (SIZES[`${name}-sm`] && `${name}-sm`);
  const img = <img {...(priority && { fetchpriority: 'high' })} {...file(name)} alt="" decoding="async" className={className} />;
  if (!small) return img;
  const { src, ...size } = file(small);
  return (
    <picture>
      <source media={compact ? COMPACT : PHONE} srcSet={src} {...size} />
      {img}
    </picture>
  );
}
