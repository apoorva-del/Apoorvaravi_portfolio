import React, { useEffect, useRef, useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)');
    const closeOnDesktop = () => setOpen(false);
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Sri Apoorvanayaki home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">SA</span>
          <span className="brand-text">Sri Apoorvanayaki <small>Creative portfolio</small></span>
        </a>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open}
          aria-controls="main-nav" onClick={() => setOpen(!open)}>
          Menu <span aria-hidden="true">☰</span>
        </button>
        <nav id="main-nav" className={open ? 'open' : ''} aria-label="Main navigation">
          {['Work', 'Skills', 'About'].map((label) => (
            <a key={label} href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
