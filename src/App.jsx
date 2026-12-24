import { I18nProvider } from './i18n/I18nProvider.jsx';
import { useI18n } from './i18n/context.js';
import Header from './components/Header.jsx';
import PageRenderer from './engine/PageRenderer.jsx';

function Page() {
  const { t } = useI18n();
  return (
    <>
      <a className="skip-link" href="#main">{t('skip')}</a>
      <Header />
      <PageRenderer />
    </>
  );
}

export default function App() {
  return <I18nProvider><Page /></I18nProvider>;
}
