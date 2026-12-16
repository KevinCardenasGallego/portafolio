import React from 'react';
import kevinPhoto from '../assets/kevin.jpg';
import { CV_URL, CV_FILENAME } from '../data/cv';

export default function SobreMi() {
  return (
    <div className="page-content">
      <h1 className="page-title">Sobre Mí</h1>
      
      <div className="about-content">
        <div className="about-text">
          <p className="about-intro">
            Soy matemático y desarrollador full stack, apasionado por la tecnología, los datos
            y las matemáticas, con experiencia en el desarrollo de soluciones de software y
            análisis de datos de alto impacto.
          </p>

          <h2 className="section-subtitle">Mi Trayectoria</h2>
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
          
          <h2 className="section-subtitle">Filosofía de Trabajo</h2>
          <p>
            Creo en el código limpio, las soluciones escalables y el aprendizaje continuo. 
            Mi enfoque combina la rigurosidad matemática con las mejores prácticas de 
            ingeniería de software para crear sistemas robustos y eficientes.
          </p>

          <h2 className="section-subtitle">Intereses</h2>
          <ul className="interests-list">
            <li>🤖 Inteligencia Artificial y Automatización</li>
            <li>🔬 Machine Learning y Data Science</li>
            <li>🏗️ Arquitectura de Software</li>
            <li>📊 Visualización de Datos</li>
            <li>🧮 Matemática Teórica y Cálculo Estocástico</li>
            <li>🚀 Tecnologías Cloud</li>
            <li>🎸 Guitarra, ⚽ fútbol y ♟️ ajedrez</li>
          </ul>

          <h2 className="section-subtitle">Idiomas</h2>
          <ul className="interests-list">
            <li>🇨🇴 Español — lengua materna</li>
            <li>🇬🇧 Inglés — básico</li>
          </ul>
        </div>

        <div className="about-image">
          <div className="profile-card">
            <img src={kevinPhoto} alt="Kevin Cárdenas" className="profile-avatar" />
            <h3>Kevin Cárdenas</h3>
            <p className="profile-role">CTO & Full Stack Developer</p>
            <p className="profile-location">📍 Medellín, Colombia</p>
            <a href={CV_URL} download={CV_FILENAME} className="btn btn-secondary profile-cv">
              Descargar CV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
