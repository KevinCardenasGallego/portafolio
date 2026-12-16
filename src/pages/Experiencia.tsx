import React from 'react';
import Icon from '../components/Icon';

interface Experience {
  position: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export default function Experiencia() {
  const experiences: Experience[] = [
    {
      position: "CTO & Cofundador",
      company: "Action EV S.A.S.",
      period: "Febrero 2026 - Actual",
      description: "Cofundé la compañía y lidero toda su área tecnológica desde el inicio: planeé y dirigí el desarrollo de su plataforma de gestión de carga de vehículos eléctricos para copropiedades, que abarca datos y analítica, agentes de inteligencia artificial, automatizaciones, facturación electrónica y pasarelas de pago.",
      achievements: [
        "Diseñé la arquitectura y construí la base del producto: backend FastAPI, frontend web React/TypeScript y app móvil React Native",
        "Lidero al equipo de desarrollo: definí su flujo de trabajo con pull requests, pruebas automáticas en CI y promoción controlada entre entornos dev → QA → producción (más de 300 pull requests integrados en 2026)",
        "Dirigí la integración con cargadores (Wallbox, Tuya y protocolo OCPP 1.6J), pagos con Wompi y facturación electrónica DIAN",
        "Desarrollé el BI para la gerencia (metas, usabilidad, ventas por sede, proyecciones) y los informes de gestión",
        "Incorporamos IA: asistente conversacional en WhatsApp y lectura automática de pliegos tarifarios y facturas en PDF",
        "Infraestructura y operación en AWS (ECS, ECR, RDS, S3, Amplify) con CI/CD en GitHub Actions",
        "Presenté la plataforma en el Congreso Nacional de Propiedad Horizontal (La Lonja, 2026)"
      ],
      technologies: ["Python", "FastAPI", "React", "TypeScript", "React Native", "MySQL", "AWS", "GitHub Actions", "LLMs", "OCPP", "IoT"]
    },
    {
      position: "Consultor & Desarrollador Freelance Full Stack",
      company: "Independiente",
      period: "Enero 2026 - Actual",
      description: "En paralelo, diseño, desarrollo y opero plataformas a la medida y herramientas de automatización con IA para clientes privados: arquitectura, desarrollo full stack, integraciones, despliegue en la nube y CI/CD.",
      achievements: [
        "Plataformas en producción para clientes privados con CI/CD en GitHub Actions y despliegue en AWS ECS o VPS",
        "Diseño end-to-end: backend FastAPI, frontend React/TypeScript y bases de datos MySQL / PostgreSQL",
        "Automatizaciones con IA generativa, como la clasificación de correos con LLMs y revisión humana de los casos dudosos",
        "Integraciones con pasarelas de pago (Wompi, Mercado Pago)",
        "Gestión directa de la relación con cliente: levantamiento de requerimientos, entrega y operación"
      ],
      technologies: ["FastAPI", "React", "TypeScript", "PostgreSQL", "MySQL", "Docker", "AWS ECS", "GitHub Actions", "LLMs"]
    },
    {
      position: "Profesor de Cátedra",
      company: "Universidad de Antioquia — Instituto de Matemáticas",
      period: "Agosto 2024 - Actual",
      description: "Ejerzo como docente universitario en el Instituto de Matemáticas, buscando que los estudiantes entiendan el porqué de cada resultado y no solo el procedimiento, y conectando la teoría con problemas concretos de la industria.",
      achievements: [
        "He dictado Álgebra y Trigonometría, Geometría Vectorial, Geometría Euclidiana, Geometría Básica y Cálculo Diferencial",
        "Promuevo el razonamiento lógico y el pensamiento crítico",
        "Diseño material didáctico, evaluaciones y acompañamiento académico",
        "Llevo al salón ejemplos reales de mi experiencia en software y datos"
      ],
      technologies: ["Docencia", "Matemáticas", "Pensamiento Crítico", "Razonamiento Lógico"]
    },
    {
      position: "Director General & Desarrollador Full Stack",
      company: "Ashtronic S.A.S.",
      period: "Junio 2024 - Enero 2026",
      description: "Liderazgo estratégico y desarrollo técnico: dirigí equipos multidisciplinarios y un portafolio de proyectos de inteligencia artificial, automatización y analítica de datos, gestioné relaciones con clientes y alianzas, y desarrollé soluciones full stack.",
      achievements: [
        "Dirigí la estrategia de la compañía y la gestión de equipos multidisciplinarios",
        "Desarrollé aplicaciones web completas con stack moderno (React, Python, TypeScript)",
        "Construí pipelines de datos y soluciones de ingeniería de datos escalables",
        "Implementé soluciones de IA y automatización para optimización de procesos",
        "Gestioné relaciones con clientes, alianzas estratégicas y portafolio de proyectos"
      ],
      technologies: ["Liderazgo", "Python", "React", "TypeScript", "PySpark", "Databricks", "IA", "Cloud"]
    },
    {
      position: "Científico de Datos",
      company: "Quind SAS",
      period: "2023 - 2024",
      description: "Desarrollo de pipelines de datos a gran escala y arquitectura lakehouse híbrida integrando servicios cloud.",
      achievements: [
        "Participé en el desarrollo de pipelines de datos utilizando PySpark, Databricks y Delta Lake",
        "Participé en la implementación de arquitectura lakehouse híbrida con AWS y GCP",
        "Contribuí a la optimización significativa en costos de procesamiento y tiempos de consulta",
        "Colaboré con equipos de producto traduciendo requerimientos en soluciones analíticas"
      ],
      technologies: ["PySpark", "Databricks", "Delta Lake", "AWS", "GCP", "BigQuery", "Cloud Storage"]
    },
    {
      position: "Desarrollador Full Stack",
      company: "Quind SAS",
      period: "2022 - 2023",
      description: "Desarrollo de soluciones de software full stack robustas con backend en Python y frontend en React.",
      achievements: [
        "Participé en el desarrollo de aplicaciones web completas con Python y React",
        "Participé en el diseño e implementación de bases de datos relacionales y arquitecturas escalables",
        "Apliqué patrones de diseño y mejores prácticas para garantizar mantenibilidad",
        "Contribuí a la implementación de sistemas con rendimiento óptimo y alta disponibilidad"
      ],
      technologies: ["Python", "React", "TypeScript", "PostgreSQL", "MySQL", "Docker", "Git"]
    }
  ];

  const education = [
    {
      degree: "Maestría en Matemáticas",
      institution: "Universidad de Antioquia",
      period: "2024 - 2026",
      description: "Trabajo de grado sustentado en 2026: «Ecuaciones Diferenciales Estocásticas Regresivas: una Introducción» — movimiento browniano, integral de Itô, teoría de EDERs y su aproximación numérica en el modelo de Black–Scholes."
    },
    {
      degree: "Matemático",
      institution: "Universidad de Antioquia",
      period: "2018 - 2023",
      description: "Trabajo de grado: «Definiciones inductivas» (2023). Monitor académico (2022–2023) en Cálculo, Álgebra Lineal, Geometría Vectorial y Álgebra y Trigonometría."
    }
  ];

  return (
    <div className="page-content">
      <header className="page-header">
        <span className="eyebrow">Trayectoria</span>
        <h1 className="page-title">Experiencia</h1>
      </header>

      <section className="page-section">
        <h2 className="section-title">Experiencia profesional</h2>
        <ol className="timeline">
          {experiences.map((exp) => (
            <li key={`${exp.position}-${exp.company}`} className="timeline-item">
              <span className="timeline-marker" aria-hidden="true" />
              <article className="card timeline-card">
                <div className="exp-header">
                  <div>
                    <h3 className="card-title">{exp.position}</h3>
                    <div className="exp-company">{exp.company}</div>
                  </div>
                  <span className="exp-period">{exp.period}</span>
                </div>
                <p className="card-text">{exp.description}</p>

                <ul className="check-list">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>

                <div className="tag-list">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tag tag-neutral">{tech}</span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-section">
        <h2 className="section-title">Educación</h2>
        <div className="education-grid">
          {education.map((edu) => (
            <article key={edu.degree} className="card education-card">
              <span className="icon-tile"><Icon name="graduationCap" size={20} /></span>
              <h3 className="card-title">{edu.degree}</h3>
              <div className="exp-company">{edu.institution}</div>
              <div className="exp-period">{edu.period}</div>
              <p className="card-text">{edu.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
