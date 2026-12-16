import React from 'react';
import kevinPhoto from '../assets/kevin.jpg';
import Icon from '../components/Icon';
import { CV_URL, CV_FILENAME } from '../data/cv';
import { LOCATION } from '../data/contact';

const INTERESTS = [
  'Inteligencia Artificial y Automatización',
  'Machine Learning y Data Science',
  'Arquitectura de Software',
  'Visualización de Datos',
  'Matemática Teórica y Cálculo Estocástico',
  'Tecnologías Cloud',
  'Guitarra',
  'Fútbol',
  'Ajedrez',
];

const FACTS = [
  { label: 'Rol actual', value: 'CTO & Cofundador, Action EV' },
  { label: 'Docencia', value: 'Profesor de cátedra, UdeA' },
  { label: 'Ubicación', value: LOCATION },
  { label: 'Idiomas', value: 'Español (nativo) · Inglés (básico)' },
];

export default function SobreMi() {
  return (
    <div className="page-content">
      <header className="page-header">
        <span className="eyebrow">Perfil</span>
        <h1 className="page-title">Sobre Mí</h1>
      </header>

      <div className="about-layout">
        <div className="prose">
          <p className="lead">
            Soy matemático, desarrollador full stack y líder técnico. Me apasiona convertir
            problemas reales en productos de software y datos que funcionan, y liderar a los
            equipos que los construyen.
          </p>

          <h2 className="section-title">Mi trayectoria</h2>
          <p>
            Hoy soy cofundador y CTO de Action EV, donde planeé y lidero toda la tecnología de
            su plataforma de movilidad eléctrica: datos y analítica, agentes de IA,
            automatizaciones, facturación electrónica y pasarelas de pago. Antes dirigí
            Ashtronic y trabajé en Quind como desarrollador full stack y científico de datos,
            construyendo aplicaciones web y pipelines sobre arquitecturas lakehouse en AWS y GCP.
          </p>
          <p>
            Complemento el ejercicio profesional con la docencia: desde 2024 soy profesor de
            cátedra en el Instituto de Matemáticas de la Universidad de Antioquia, donde terminé
            y sustenté la maestría en Matemáticas con una monografía sobre ecuaciones
            diferenciales estocásticas regresivas.
          </p>

          <h2 className="section-title">Liderazgo</h2>
          <p>
            En Action EV lidero al equipo de desarrollo desde la fundación de la compañía:
            defino la arquitectura y las prioridades técnicas, reviso e integro el trabajo del
            equipo y establecí un flujo de entrega con pull requests, pruebas automáticas y
            entornos de desarrollo, QA y producción. En 2026 integramos más de 300 pull requests.
            También represento la tecnología de la compañía ante clientes, aliados y el sector,
            como en el Congreso Nacional de Propiedad Horizontal.
          </p>
          <p>
            Antes, como director general de Ashtronic, dirigí la operación de la empresa y
            equipos multidisciplinarios en proyectos de inteligencia artificial, automatización
            y analítica, y gestioné la relación con clientes y aliados estratégicos. La docencia
            completa esa faceta: explicar con claridad lo difícil es lo mismo que necesito para
            alinear a un equipo alrededor de una decisión técnica.
          </p>

          <h2 className="section-title">Filosofía de trabajo</h2>
          <p>
            Creo en el código limpio, las soluciones escalables y el aprendizaje continuo.
            Mi enfoque combina la rigurosidad matemática con las mejores prácticas de
            ingeniería de software para crear sistemas robustos y eficientes.
          </p>

          <h2 className="section-title">Intereses</h2>
          <div className="tag-list">
            {INTERESTS.map((interest) => (
              <span key={interest} className="tag tag-neutral tag-lg">{interest}</span>
            ))}
          </div>
        </div>

        <aside className="card profile-card">
          <img src={kevinPhoto} alt="Kevin Cárdenas" className="profile-photo" />
          <h3 className="profile-name">Kevin Cárdenas</h3>
          <p className="profile-role">CTO · Desarrollador Full Stack</p>
          <dl className="profile-facts">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <a href={CV_URL} download={CV_FILENAME} className="btn btn-primary btn-block">
            <Icon name="download" size={16} />
            Descargar CV
          </a>
        </aside>
      </div>
    </div>
  );
}
