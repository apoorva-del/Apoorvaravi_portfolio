import React, { useRef, useState } from 'react';
import { asset, studies } from '../data';
import ProjectDialog from './ProjectDialog';

const filters = ['All', '3D Art', 'VFX', 'Environment'];

export default function Work() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const opener = useRef(null);
  const visible = studies.filter((study) => filter === 'All' || study.category === filter);

  function closeProject() {
    setSelected(null);
    requestAnimationFrame(() => opener.current?.focus());
  }

  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="section-line" /> 01 / SELECTED WORK</p>
            <h2 id="work-title">Visual studies</h2>
          </div>
          <p className="section-description">A collection of illustrative concepts in 3D, VFX and environment art.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter visual studies">
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <div className="project-grid" id="projects">
          {visible.map((study) => (
            <article className="project" key={study.id}>
              <button className="project-button" type="button" onClick={(event) => {
                opener.current = event.currentTarget;
                setSelected(study);
              }}>
                <img src={asset(study.image)} alt="" width="800" height="560" loading="lazy" />
                <span className="project-info">
                  <span className="project-category">{study.category.toUpperCase()}</span>
                  <span className="project-title">{study.title} <span aria-hidden="true">↗</span></span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
      {selected && <ProjectDialog study={selected} onClose={closeProject} />}
    </section>
  );
}
