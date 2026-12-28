import { useLayoutEffect } from 'react';
import { watchEntrances } from './entrance.js';
import { playSplash } from './splash.js';
import { registry } from './registry.js';
import { site } from './content.js';

const render = ({ id, type }) => {
  const Section = registry[type];
  return Section ? <Section key={id} id={id} /> : null;
};

/** Renderiza as seções na ordem definida em site.json (o footer fica fora do <main>). */
export default function PageRenderer() {
  useLayoutEffect(() => playSplash(watchEntrances), []);
  const sections = site.sections.filter((s) => s.enabled);
  return (
    <>
      <main id="main" tabIndex={-1}>{sections.filter((s) => s.type !== 'footer').map(render)}</main>
      {sections.filter((s) => s.type === 'footer').map(render)}
    </>
  );
}
