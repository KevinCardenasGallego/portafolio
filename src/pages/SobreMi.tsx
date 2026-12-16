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
            Soy matemático y desarrollador full stack, apasionado por la tecnología, los datos
            y las matemáticas, con experiencia en el desarrollo de soluciones de software y
            análisis de datos de alto impacto.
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
            cátedra en el Instituto de Matemáticas de la Universidad de Antioquia, donde estoy
            terminando la maestría en Matemáticas con una monografía sobre ecuaciones
            diferenciales estocásticas regresivas.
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
