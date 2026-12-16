import React from 'react';
import Icon, { type IconName } from '../components/Icon';

interface Skill {
  category: string;
  items: string[];
}

export default function Habilidades() {
  const skills: Skill[] = [
    {
      category: "Desarrollo Full Stack",
      items: ["Python", "FastAPI", "Django", "SQLAlchemy", "React", "TypeScript", "React Native", "Expo", "JavaScript", "Material UI", "Tailwind CSS", "HTML/CSS"]
    },
    {
      category: "IA Generativa & Automatización",
      items: ["Integración de LLMs", "Agentes con Function Calling", "Clasificación con LLMs", "Extracción de Datos desde PDF e Imágenes", "Automatización de Procesos"]
    },
    {
      category: "Analítica de Datos",
      items: ["PySpark", "Databricks", "Delta Lake", "BigQuery", "Cloud Storage", "Dataproc", "Python", "SQL"]
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS (ECS, ECR, RDS, S3, Lambda, Amplify)", "GCP (BigQuery, Cloud Storage, Dataproc)", "Docker / Docker Compose", "GitHub Actions (CI/CD)", "Nginx / Caddy", "Serverless"]
    },
    {
      category: "Bases de Datos",
      items: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB"]
    },
    {
      category: "Integraciones",
      items: ["Wompi", "Mercado Pago", "Facturación Electrónica DIAN", "WhatsApp Cloud API", "Gmail API / IMAP", "OCPP 1.6J", "Wallbox API", "Tuya API"]
    },
    {
      category: "Calidad & Testing",
      items: ["pytest", "Vitest", "Pruebas e2e", "mypy", "ruff", "ESLint"]
    },
    {
      category: "Liderazgo & Gestión",
      items: ["Dirección de Tecnología (CTO)", "Liderazgo de Equipos de Desarrollo", "Revisión de Código y Pull Requests", "Arquitectura de Soluciones", "Metodologías Ágiles", "Relación con Clientes y Aliados", "Toma de Decisiones Data-Driven"]
    },
    {
      category: "Matemáticas",
      items: ["Ecuaciones Diferenciales Estocásticas", "Cálculo Estocástico", "Probabilidad", "Métodos Numéricos", "Álgebra Lineal", "Cálculo", "Modelado Matemático"]
    }
  ];

  const tools = [
    "Git", "GitHub", "VS Code", "Databricks", "Docker",
    "GCP Console", "AWS Console", "Jupyter", "Postman", "LaTeX"
  ];

  const competencies: { icon: IconName; title: string; text: string }[] = [
    { icon: 'target', title: 'Resolución de problemas', text: 'Análisis profundo y soluciones creativas a desafíos técnicos complejos' },
    { icon: 'zap', title: 'Desarrollo ágil', text: 'Iteración rápida y entrega continua de valor' },
    { icon: 'trendingUp', title: 'Optimización', text: 'Mejora de rendimiento y eficiencia de sistemas' },
    { icon: 'users', title: 'Liderazgo de equipos', text: 'Dirección técnica, revisión de código y acompañamiento del equipo hasta producción' },
  ];

  return (
    <div className="page-content">
      <header className="page-header">
        <span className="eyebrow">Stack</span>
        <h1 className="page-title">Habilidades</h1>
        <p className="page-description">
          Tecnologías y herramientas con las que trabajo regularmente para construir soluciones
          robustas y escalables.
        </p>
      </header>

      <section className="page-section">
        <h2 className="section-title">Áreas de especialización</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill.category} className="card skill-card">
              <h3 className="skill-title">{skill.category}</h3>
              <div className="tag-list">
                {skill.items.map((item) => (
                  <span key={item} className="tag tag-neutral">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-title">Herramientas</h2>
        <div className="tag-list">
          {tools.map((tool) => (
            <span key={tool} className="tag tag-neutral tag-lg">{tool}</span>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-title">Competencias clave</h2>
        <div className="competencies-grid">
          {competencies.map((c) => (
            <div key={c.title} className="card competency">
              <span className="icon-tile"><Icon name={c.icon} size={20} /></span>
              <div>
                <h3 className="competency-title">{c.title}</h3>
                <p className="competency-text">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
