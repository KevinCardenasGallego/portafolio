import React, { useState } from 'react';
import Icon from '../components/Icon';
import { productionProjects, otherProjects, type Project } from '../data/projects';

const COLLAPSED_HIGHLIGHTS = 4;
const COLLAPSED_TAGS = 8;
const EXPAND_HIGHLIGHTS_THRESHOLD = 6;

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  const isExpandable =
    project.highlights.length > EXPAND_HIGHLIGHTS_THRESHOLD ||
    project.tags.length > COLLAPSED_TAGS ||
    !!project.summary;

  const visibleDescription =
    !expanded && project.summary ? project.summary : project.description;

  const visibleHighlights =
    expanded || !isExpandable
      ? project.highlights
      : project.highlights.slice(0, COLLAPSED_HIGHLIGHTS);

  const visibleTags =
    expanded || !isExpandable
      ? project.tags
      : project.tags.slice(0, COLLAPSED_TAGS);

  const hiddenTagsCount = project.tags.length - visibleTags.length;
  const hasFooter = isExpandable || project.link || project.github;

  return (
    <article className="card project-card">
      {(project.status || project.client) && (
        <div className="project-meta">
          {project.status && <span className="badge badge-status">{project.status}</span>}
          {project.client && <span className="badge">{project.client}</span>}
        </div>
      )}
      <h3 className="card-title">{project.title}</h3>
      <p className="card-text">{visibleDescription}</p>

      <ul className="check-list">
        {visibleHighlights.map((highlight, i) => (
          <li key={i}>{highlight}</li>
        ))}
      </ul>

      <div className="tag-list">
        {visibleTags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
        {!expanded && hiddenTagsCount > 0 && (
          <span className="tag tag-more">+{hiddenTagsCount}</span>
        )}
      </div>

      {hasFooter && (
        <div className="card-footer">
          {isExpandable && (
            <button
              type="button"
              className="text-button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
            >
              {expanded ? 'Ver menos' : 'Ver más'}
              <Icon name={expanded ? 'chevronUp' : 'chevronDown'} size={16} />
            </button>
          )}

          {(project.link || project.github) && (
            <div className="card-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="text-link">
                  <Icon name="github" size={16} />
                  GitHub
                </a>
              )}
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="text-link">
                  Ver sitio
                  <Icon name="externalLink" size={16} />
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function Proyectos() {
  return (
    <div className="page-content">
      <header className="page-header">
        <span className="eyebrow">Portafolio</span>
        <h1 className="page-title">Proyectos</h1>
        <p className="page-description">
          Una selección de proyectos en los que he trabajado, desde plataformas full stack en
          producción hasta ingeniería de datos y trabajo académico.
        </p>
      </header>

      <section className="page-section">
        <h2 className="section-title">En producción</h2>
        <p className="section-description">
          Plataformas activas con CI/CD automatizado. El código de los clientes es privado, pero
          su arquitectura y alcance ilustran el tipo de soluciones que diseño y opero de punta a punta.
        </p>
        <div className="projects-grid">
          {productionProjects.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-title">Otros proyectos y áreas de trabajo</h2>
        <div className="projects-grid projects-grid-2">
          {otherProjects.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </section>
    </div>
  );
}
