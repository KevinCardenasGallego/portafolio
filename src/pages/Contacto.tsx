import React from 'react';
import Icon, { type IconName } from '../components/Icon';
import { CV_URL, CV_FILENAME } from '../data/cv';
import {
  EMAIL, PHONE_DISPLAY, PHONE_TEL, LOCATION, GITHUB_USER, GITHUB_URL,
  LINKEDIN_USER, LINKEDIN_URL, WHATSAPP_URL, WHATSAPP_HELLO_URL,
} from '../data/contact';

interface ContactMethod {
  icon: IconName;
  title: string;
  value: string;
  link?: string;
}

const CONTACT_METHODS: ContactMethod[] = [
  { icon: 'mail', title: 'Email', value: EMAIL, link: `mailto:${EMAIL}` },
  { icon: 'whatsapp', title: 'WhatsApp', value: PHONE_DISPLAY, link: WHATSAPP_URL },
  { icon: 'phone', title: 'Teléfono', value: PHONE_DISPLAY, link: `tel:${PHONE_TEL}` },
  { icon: 'linkedin', title: 'LinkedIn', value: LINKEDIN_USER, link: LINKEDIN_URL },
  { icon: 'github', title: 'GitHub', value: GITHUB_USER, link: GITHUB_URL },
  { icon: 'mapPin', title: 'Ubicación', value: LOCATION },
];

export default function Contacto() {
  return (
    <div className="page-content">
      <header className="page-header">
        <span className="eyebrow">Hablemos</span>
        <h1 className="page-title">Contacto</h1>
        <p className="page-description">
          ¿Tienes un proyecto en mente o quieres colaborar? Escríbeme por cualquiera de estos canales.
        </p>
      </header>

      <div className="contact-layout">
        <section>
          <h2 className="section-title">Información de contacto</h2>
          <ul className="contact-list">
            {CONTACT_METHODS.map((method) => {
              const content = (
                <>
                  <span className="icon-tile"><Icon name={method.icon} size={18} /></span>
                  <span className="contact-details">
                    <span className="contact-label">{method.title}</span>
                    <span className="contact-value">{method.value}</span>
                  </span>
                </>
              );
              return (
                <li key={method.title}>
                  {method.link ? (
                    <a
                      href={method.link}
                      className="contact-item is-link"
                      {...(method.link.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="contact-item">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card contact-panel">
          <h2 className="section-title">Contáctame directamente</h2>
          <p className="card-text">
            Prefiero WhatsApp para respuestas rápidas. Para consultas detalladas, el email funciona
            mejor.
          </p>
          <div className="contact-actions">
            <a href={WHATSAPP_HELLO_URL} target="_blank" rel="noreferrer" className="btn btn-primary btn-block">
              <Icon name="whatsapp" size={18} />
              Enviar WhatsApp
            </a>
            <a href={`mailto:${EMAIL}`} className="btn btn-secondary btn-block">
              <Icon name="mail" size={18} />
              Enviar email
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="btn btn-secondary btn-block">
              <Icon name="linkedin" size={18} />
              Conectar en LinkedIn
            </a>
            <a href={CV_URL} download={CV_FILENAME} className="btn btn-secondary btn-block">
              <Icon name="download" size={18} />
              Descargar hoja de vida
            </a>
          </div>
          <div className="availability">
            <span className="status-dot" aria-hidden="true" />
            <p>
              <strong>Disponible</strong> para proyectos freelance y oportunidades de colaboración.
              Respuesta típica en 24–48 horas.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
