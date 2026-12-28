import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Albert Sans auto-hospedada (@fontsource-variable, licença OFL, font-display: swap).
import '@fontsource-variable/albert-sans';
import './fallback-fonts.css';
import './tokens.css';
import './styles.css';
import App from './App.jsx';
import { messages, projects, site } from './engine/content.js';
import { validateContent } from './engine/validate.js';
import { prepareSplash } from './engine/splash.js';
import { redirectLegacyLang, restoreLangScroll } from './i18n/I18nProvider.jsx';

if (import.meta.env.DEV) validateContent({ site, projects, messages });

// ?lang=xx (links antigos) → /xx/; senão monta o app no idioma do caminho.
if (!redirectLegacyLang()) {
  prepareSplash();
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  restoreLangScroll();
}
