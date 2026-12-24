import { COMPACT } from '../engine/breakpoints.js';

const FILES = import.meta.glob('./*.webp', { eager: true, import: 'default', query: '?url' });

/** Tamanho real de cada arquivo: reserva o espaço antes de carregar (sem CLS). Gerados por scripts/illustrations/. */
const SIZES = {
  hero: [1760, 1280],
  'hero-mobile': [1080, 960],
  frontend: [1020, 850],
  backend: [1020, 850],
  security: [1020, 850],
  'step-1': [1080, 900],
  'step-2': [1080, 900],
  'step-3': [1080, 900],
  'step-4': [1080, 900],
  'plan-1': [840, 700],
  'plan-2': [840, 700],
  'plan-3': [840, 700],
  'plan-4': [840, 700],
  wave: [1500, 1250],
};

const file = (name) => ({ src: FILES[`./${name}.webp`], width: SIZES[name][0], height: SIZES[name][1] });

/**
 * Ilustração decorativa (alt vazio) com fundo transparente. O enquadramento fica no CSS (--art-* em tokens.css).
 * `compact`: outra composição para telas de até 900px. `priority`: para a primeira dobra (não espera a rolagem).
 */
export default function Illustration({ name, compact, priority, className }) {
  // loading antes de src: o React aplica na ordem, e Safari e Firefox começam a baixar assim que src entra.
  const img = <img {...(priority ? { fetchpriority: 'high' } : { loading: 'lazy' })} {...file(name)} alt="" decoding="async" className={className} />;
  if (!compact) return img;
  const { src, ...size } = file(compact);
  return (
    <picture>
      <source media={COMPACT} srcSet={src} {...size} />
      {img}
    </picture>
  );
}
