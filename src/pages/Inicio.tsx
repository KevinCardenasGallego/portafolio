import React from 'react';
import kevinPhoto from '../assets/kevin.jpg';
import Icon from '../components/Icon';
import { allProjects, productionProjects, technologiesCount } from '../data/projects';
import { getYearsOfExperience } from '../data/experience';
import { CV_URL, CV_FILENAME } from '../data/cv';
import { WHATSAPP_HELLO_URL } from '../data/contact';
import { pageHref } from '../data/pages';

const FEATURED_TAGS = 8;

export default function Inicio() {
  const stats = [
    { value: `${getYearsOfExperience()}+`, label: 'Años de experiencia' },
    { value: `${allProjects.length}`, label: 'Proyectos' },
    { value: `${productionProjects.length}`, label: 'Plataformas en producción' },
    { value: `${technologiesCount}+`, label: 'Tecnologías' },
  ];
  const featured = productionProjects[0];

  return (
    <div className="page-content">
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">CTO & Cofundador · Action EV</span>
          <h1 className="hero-title">
            Hola, soy <span className="hero-name">Kevin Cárdenas</span>
          </h1>
          <p className="hero-role">Desarrollador Full Stack · Ingeniería de Datos · Matemático</p>
          <p className="hero-description">
            Lidero equipos técnicos y construyo productos de software y datos de extremo a
            extremo: APIs, frontends, apps móviles, pipelines e integraciones con IA. Enfocado en
            soluciones mantenibles, medibles y listas para producción.
          </p>
          <div className="hero-cta">
            <a href={WHATSAPP_HELLO_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
              Contáctame
              <Icon name="arrowRight" size={16} />
            </a>
            <a href={CV_URL} download={CV_FILENAME} className="btn btn-secondary">
              <Icon name="download" size={16} />
              Descargar CV
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <img src={kevinPhoto} alt="Kevin Cárdenas" />
        </div>
      </section>

      <section className="stats-grid" aria-label="Resumen">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-number">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      <section className="featured">
        <div className="section-head">
          <h2 className="section-title">Proyecto destacado</h2>
          <a href={pageHref('proyectos')} className="text-link">
            Ver todos los proyectos
            <Icon name="arrowRight" size={16} />
          </a>
        </div>
        <article className="card featured-card">
          <div className="project-meta">
            {featured.status && <span className="badge badge-status">{featured.status}</span>}
            {featured.client && <span className="badge">{featured.client}</span>}
          </div>
          <h3 className="card-title">{featured.title}</h3>
          <p className="card-text">{featured.summary ?? featured.description}</p>
          <div className="tag-list">
            {featured.tags.slice(0, FEATURED_TAGS).map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
            {featured.tags.length > FEATURED_TAGS && (
              <span className="tag tag-more">+{featured.tags.length - FEATURED_TAGS}</span>
            )}
          </div>
        </article>
      </section>
    </div>
  );
}
