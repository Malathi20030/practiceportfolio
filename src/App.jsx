import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Proficiencies from './components/Proficiencies';
import Work from './components/Work';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Badge from './components/Badge';
import ScrollReveal from './components/ScrollReveal';
import MouseFollower from './components/MouseFollower';

function App() {
  return (
    <>
      <Navigation />
      <MouseFollower />
      <main className="container">
        <Hero />

        <ScrollReveal>
          <Proficiencies />
        </ScrollReveal>

        <ScrollReveal>
          <Work />
        </ScrollReveal>

        <ScrollReveal>
          <Education />
        </ScrollReveal>

        <ScrollReveal>
          <Certificates />
        </ScrollReveal>

        <ScrollReveal>
          <Projects />
        </ScrollReveal>

        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <Badge />
    </>
  );
}

export default App;
