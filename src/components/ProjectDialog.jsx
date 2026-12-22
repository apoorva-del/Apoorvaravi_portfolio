import React, { useEffect, useRef } from 'react';
import { asset } from '../data';

export default function ProjectDialog({ study, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);

  function handleBackdrop(event) {
    if (event.target !== dialog.current) return;
    const bounds = dialog.current.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
  }

  return (
    <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={(event) => {
      event.preventDefault();
      onClose();
    }} onClick={handleBackdrop}>
      <div className="dialog-content">
        <button className="dialog-close" type="button" aria-label="Close project" onClick={onClose} autoFocus>×</button>
        <img src={asset(study.image)} alt={study.title + ' concept artwork'} width="800" height="560" />
        <div className="dialog-copy">
          <p className="eyebrow">{study.category} / CONCEPT STUDY</p>
          <h2 id="dialog-title">{study.title}</h2>
          <p>{study.description}</p>
          <p id="dialog-focus">{study.focus}</p>
        </div>
      </div>
    </dialog>
  );
}
