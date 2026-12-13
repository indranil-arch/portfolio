import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { About, WhatIDo } from "./sections/Intro";
import { Projects } from "./sections/Projects";
import { Beyond, Community, Contact, Events, Tech } from "./sections/More";

export default function App() {
  return (
    <>
      <a href="#work" className="skip-link">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <WhatIDo />
        <About />
        <Projects />
        <Tech />
        <Community />
        <Events />
        <Beyond />
        <Contact />
      </main>
    </>
  );
}
