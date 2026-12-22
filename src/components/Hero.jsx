import React from 'react';
import { asset } from '../data';

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> DIGITAL ART PORTFOLIO</p>
        <h1 id="hero-title">Sri<br />Apoorvanayaki<span className="period">.</span></h1>
        <p className="hero-role">VFX &amp; 3D Developer</p>
        <p className="hero-description">Creating cinematic digital worlds through visual effects, 3D art and thoughtful scene design.</p>
        <div className="hero-actions">
          <a className="button-primary" href="#work">Explore work <span aria-hidden="true">↗</span></a>
          <a className="quiet-link" href="#about">About me <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="portrait-stage">
        <div className="orbit orbit-one" aria-hidden="true" />
        <div className="orbit orbit-two" aria-hidden="true" />
        <div className="portrait-frame">
          <img src={asset('portrait.png')} alt="Sri Apoorvanayaki" width="1199" height="1312" />
        </div>
        <span className="portrait-tag"><span className="status-dot" /> ARTIST PROFILE</span>
        <span className="stage-index" aria-hidden="true">SA / 01</span>
      </div>
    </section>
  );
}
