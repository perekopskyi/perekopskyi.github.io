import { About } from "../sections/About.tsx";
import { Contact } from "../sections/Contact.tsx";
import { Experience } from "../sections/Experience.tsx";
import { Hero } from "../sections/Hero.tsx";
import { Projects } from "../sections/Projects.tsx";
import { Skills } from "../sections/Skills.tsx";

export const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
};
