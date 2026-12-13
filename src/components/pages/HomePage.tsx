import { About } from '../sections/About';
import { Certifications } from '../sections/Certifications';
import { Contact } from '../sections/Contact';
import { Hero } from '../sections/Hero';
import { Projects } from '../sections/Projects';
import { Skills } from '../sections/Skills';
import { Timeline } from '../sections/Timeline';

/** Ordre fixé par CLAUDE.md §3 : les projets prouvent avant que les compétences n'affirment. */
export function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <Skills />
      <Timeline />
      <Certifications />
      <About />
      <Contact />
    </>
  );
}
