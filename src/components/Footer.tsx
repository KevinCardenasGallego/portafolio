import React from 'react';
import Icon from './Icon';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/contact';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-text">
          © {new Date().getFullYear()} Kevin Cárdenas · Construido con React, TypeScript y Vite
        </p>
        <div className="footer-links">
          <a href={`mailto:${EMAIL}`} className="icon-button" aria-label="Email">
            <Icon name="mail" />
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="icon-button" aria-label="GitHub">
            <Icon name="github" />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="icon-button" aria-label="LinkedIn">
            <Icon name="linkedin" />
          </a>
        </div>
      </div>
    </footer>
  );
}
