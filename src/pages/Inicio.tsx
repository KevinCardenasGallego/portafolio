import React from 'react';
import kevinPhoto from '../assets/kevin.jpg';
import { allProjects, technologiesCount } from '../data/projects';
import { getYearsOfExperience } from '../data/experience';
import { CV_URL, CV_FILENAME } from '../data/cv';

export default function Inicio() {
  const yearsOfExperience = getYearsOfExperience();
  const projectsCount = allProjects.length;

  return (
    <div className="page-content">
      <div className="hero-section">
        <div className="hero-photo">
          <img src={kevinPhoto} alt="Kevin Cárdenas" />
        </div>
        <h1 className="hero-title">
          Hola, soy <span className="highlight">Kevin Cárdenas</span>
        </h1>
        <p className="hero-subtitle">
          CTO & Full Stack Developer · Data Engineer · Matemático
        </p>
        <p className="hero-description">
          Cofundador y CTO de Action EV. Construyo productos de software y datos de extremo
          a extremo: APIs, frontends, apps móviles, pipelines e integraciones con IA.
          Enfocado en soluciones mantenibles, medibles y listas para producción.
        </p>

        <div className="hero-cta">
          <a
            href="https://wa.me/573148810204?text=Hola%20Kevin,%20me%20gustaría%20contactarte"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Contáctame
          </a>
          <a href={CV_URL} download={CV_FILENAME} className="btn btn-secondary">
            Descargar CV
          </a>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{yearsOfExperience}+</div>
          <div className="stat-label">Años de Experiencia</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{projectsCount}+</div>
          <div className="stat-label">Proyectos Completados</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{technologiesCount}+</div>
          <div className="stat-label">Tecnologías</div>
        </div>
      </div>
    </div>
  );
}
