import { LOGO_ANPE, LOGO_EYES, LOGO_M } from '../illustrations/logo.js';

/** Logo completa ("manpe"), na cor do texto ao redor. */
export default function Wordmark({ name }) {
  return (
    <svg className="wordmark" viewBox="0 0 363.45 78" fill="currentColor" role="img" aria-label={name}>
      <path d={LOGO_M + LOGO_EYES + LOGO_ANPE} />
    </svg>
  );
}
