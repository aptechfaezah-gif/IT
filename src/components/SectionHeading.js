'use client';

import ScrollReveal from './ScrollReveal';
import './SectionHeading.css';

export default function SectionHeading({
  badge,
  title,
  description,
  center = true,
  light = false,
  titleClassName = '',
}) {
  return (
    <ScrollReveal>
      <div className={`section-heading ${center ? 'text-center' : ''} ${light ? 'light' : ''}`}>
        {badge && <span className="badge-custom">{badge}</span>}
        <h2 className={`section-title ${titleClassName}`.trim()}>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </ScrollReveal>
  );
}