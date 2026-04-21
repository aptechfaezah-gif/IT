'use client';

import Image from 'next/image';
import ScrollReveal from './ScrollReveal';
import './PortfolioCard.css';

export default function PortfolioCard({ project, index = 0 }) {
  return (
    <ScrollReveal animation="fadeUp" delay={index * 0.1}>
      <div className="portfolio-card">
        <div className="portfolio-card-image">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="portfolio-image"
          />
          <div className="portfolio-card-overlay">
            <div className="portfolio-overlay-content">
              <span className="portfolio-category">{project.category}</span>
              <h3 className="portfolio-title">{project.title}</h3>
              <p className="portfolio-desc">{project.description}</p>
              <div className="portfolio-techs">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span key={tech} className="portfolio-tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="portfolio-card-body">
          <span className="portfolio-category-badge">{project.category}</span>
          <h4 className="portfolio-card-title">{project.title}</h4>
          <p className="portfolio-card-client">{project.client} · {project.year}</p>
        </div>
      </div>
    </ScrollReveal>
  );
}