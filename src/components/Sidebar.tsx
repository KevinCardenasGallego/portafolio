import React, { useEffect, useState } from 'react';
import kevinPhoto from '../assets/kevin.jpg';
import Icon from './Icon';
import { PAGES, pageHref, type PageId } from '../data/pages';
import { CV_URL, CV_FILENAME } from '../data/cv';
import { GITHUB_URL, LINKEDIN_URL } from '../data/contact';

interface SidebarProps {
  currentPage: PageId;
}

export default function Sidebar({ currentPage }: SidebarProps) {
  // En móvil la barra lateral es un panel que se abre con el botón de menú.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="mobile-bar">
        <a href={pageHref('inicio')} className="mobile-brand">
          <img src={kevinPhoto} alt="" className="mobile-avatar" />
          <span>Kevin Cárdenas</span>
        </a>
        <button
          type="button"
          className="icon-button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="sidebar"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </header>

      <div
        className={`sidebar-backdrop ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside id="sidebar" className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="sidebar-brand">
          <img src={kevinPhoto} alt="Kevin Cárdenas" className="sidebar-avatar" />
          <div>
            <div className="sidebar-name">Kevin Cárdenas</div>
            <div className="sidebar-role">CTO · Action EV</div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Secciones">
          {PAGES.map((item) => (
            <a
              key={item.id}
              href={pageHref(item.id)}
              className={`sidebar-link ${currentPage === item.id ? 'is-active' : ''}`}
              aria-current={currentPage === item.id ? 'page' : undefined}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <a href={CV_URL} download={CV_FILENAME} className="btn btn-secondary btn-block">
            <Icon name="download" size={16} />
            Descargar CV
          </a>
          <div className="sidebar-social">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="icon-button" aria-label="GitHub">
              <Icon name="github" />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="icon-button" aria-label="LinkedIn">
              <Icon name="linkedin" />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
