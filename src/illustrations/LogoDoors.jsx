import { useId } from 'react';
import { LOGO_DOORS, LOGO_EYES, LOGO_M } from './logo.js';

const W = 75.2; // capa 16:10 com a altura do vão
const H = 47;

/** O m gigante com uma imagem em cada vão. images: [{ src, alt }]; só as duas primeiras cabem. */
export default function LogoDoors({ images, className }) {
  const uid = useId();
  const shown = images.slice(0, LOGO_DOORS.length);
  return (
    <svg className={className} viewBox="0 0 112 58" role="img" aria-label={shown.map((x) => x.alt).join('. ')}>
      {shown.map((x, i) => (
        <g key={x.src}>
          <clipPath id={`${uid}${i}`}><path d={LOGO_DOORS[i].d} /></clipPath>
          <image href={x.src} x={LOGO_DOORS[i].center - W / 2} y={58 - H} width={W} height={H} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${uid}${i})`} />
        </g>
      ))}
      <path d={LOGO_M} fill="currentColor" />
      <path d={LOGO_EYES} className="logo-eyes" />
    </svg>
  );
}
