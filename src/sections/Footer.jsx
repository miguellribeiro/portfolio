import { useI18n } from '../i18n/context.js';
import { site } from '../engine/content.js';
import Wordmark from '../components/Wordmark.jsx';

export default function Footer({ id }) {
  const { t } = useI18n();
  return (
    <footer id={id} className="footer">
      <Wordmark name={site.brand.name} />
      <p>© {new Date().getFullYear()} {t('footer.text')}</p>
    </footer>
  );
}
