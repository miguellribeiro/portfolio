import { useI18n } from '../i18n/context.js';
import { projects } from '../engine/content.js';
import { EXTERNAL } from '../engine/channels.js';
import LogoDoors from '../illustrations/LogoDoors.jsx';

const cover = (p) => `${import.meta.env.BASE_URL}projects/${p.id}/${p.cover}`;

/** Os dois vãos do m gigante são as portas dos dois primeiros projetos; a lista mostra todos. */
export default function Projects({ id }) {
  const { t } = useI18n();
  const tags = t('projects.tags');
  return (
    <section id={id} className="projects">
      <div className="projects__inner">
        <div className="projects__head" data-enter="rise">
          <h2>{t('projects.title')}</h2>
          <p className="lead">{t('projects.subtitle')}</p>
        </div>
        <LogoDoors className="projects__doors" data-enter="settle" images={projects.map((p) => ({ src: cover(p), alt: t(`projects.items.${p.id}.alt`) }))} />
        <div className="projects__list">
          {projects.map((p) => (
            <article key={p.id} data-enter="rise">
              <h3>{t(`projects.items.${p.id}.title`)}</h3>
              <p>{t(`projects.items.${p.id}.description`)}</p>
              <p className="projects__meta">
                {[t(`projects.status.${p.status}`), p.confidential && t('projects.confidential'), p.tags.map((x) => tags[x] || x).join(', ')].filter(Boolean).map((x) => `${x}.`).join(' ')}
              </p>
              {(p.links.demo || p.links.repo) && (
                <p className="projects__links">
                  {p.links.demo && <a href={p.links.demo} {...EXTERNAL}>{t('projects.demo')}</a>}
                  {p.links.repo && <a href={p.links.repo} {...EXTERNAL}>{t('projects.repo')}</a>}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
