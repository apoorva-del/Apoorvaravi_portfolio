import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import { skills } from './data';

function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <p className="eyebrow"><span className="section-line" /> 02 / SKILLS</p>
        <h2 id="skills-title">Creative toolkit</h2>
        <div className="skill-grid">
          {skills.map((skill, index) => (
            <article key={skill.title}>
              <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about container" id="about" aria-labelledby="about-title">
      <p className="eyebrow"><span className="section-line" /> 03 / PROFILE</p>
      <h2 id="about-title">About me</h2>
      <p>I’m Sri Apoorvanayaki, a VFX and 3D developer with a creative focus on digital forms, cinematic lighting and visual storytelling.</p>
      <p>I enjoy exploring how materials, motion and atmosphere work together to shape a scene from its first idea to the final image.</p>
      <a className="quiet-link" href="#top">Back to top ↑</a>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    // Preserve the original page's clipboard behavior.
    const preventClipboard = (event) => event.preventDefault();
    const events = ['copy', 'cut', 'paste'];
    events.forEach((type) => document.addEventListener(type, preventClipboard));
    return () => events.forEach((type) => document.removeEventListener(type, preventClipboard));
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Skills />
        <About />
      </main>
      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Sri Apoorvanayaki</span>
          <span>VFX &amp; 3D Developer</span>
        </div>
      </footer>
    </>
  );
}
