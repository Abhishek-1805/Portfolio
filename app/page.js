import Nav from '../components/Nav';
import Hero from '../components/Hero';
import BentoOverview from '../components/BentoOverview';
import TechMarquee from '../components/TechMarquee';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <BentoOverview />
      <TechMarquee />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </main>
  );
}
