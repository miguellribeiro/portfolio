import Hero from '../sections/Hero.jsx';
import Services from '../sections/Services.jsx';
import Projects from '../sections/Projects.jsx';
import Process from '../sections/Process.jsx';
import Plans from '../sections/Plans.jsx';
import Contact from '../sections/Contact.jsx';
import Footer from '../sections/Footer.jsx';

/**
 * Registry: `type` (em site.json → sections) → componente.
 * Para criar uma nova seção: crie o componente em src/sections/,
 * registre aqui e adicione { id, type, enabled } em site.json.
 */
export const registry = {
  hero: Hero,
  services: Services,
  projects: Projects,
  process: Process,
  plans: Plans,
  contact: Contact,
  footer: Footer,
};
