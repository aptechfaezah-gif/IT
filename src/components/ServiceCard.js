'use client';

import Link from 'next/link';
import { FaArrowRight, FaCode, FaMobileAlt, FaLaptopCode, FaCogs, FaPaintBrush, FaSearchDollar, FaChartLine } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';
import './ServiceCard.css';

const iconMap = {
  FaCode: FaCode,
  FaMobileAlt: FaMobileAlt,
  FaLaptopCode: FaLaptopCode,
  FaCogs: FaCogs,
  FaPaintBrush: FaPaintBrush,
  FaSearchDollar: FaSearchDollar,
  FaChartLine: FaChartLine,
};

export default function ServiceCard({ service, index = 0 }) {
  const IconComponent = iconMap[service.icon] || FaCode;
  const isSeo = service.slug === 'seo-digital-marketing';
  const isWebDev = service.slug === 'web-development';
  const isSoftwareDev = service.slug === 'software-development';
  const isItConsulting = service.slug === 'it-consulting-and-strategy';
  const isGraphicsDesign = service.slug === 'graphics-design';

  return (
    <ScrollReveal animation="fadeUp" delay={index * 0.1}>
      <Link href={`/service/${service.slug}`} className="service-card-link">
        <div className="service-card" style={{ '--card-color': service.color }}>
          <div className="service-card-icon">
            {isSeo ? (
              <span className="service-card-icon-mask seo-icon-mask" aria-hidden="true" />
            ) : isWebDev ? (
              <span className="service-card-icon-mask webdev-icon-mask" aria-hidden="true" />
            ) : isSoftwareDev ? (
              <span className="service-card-icon-mask softwaredev-icon-mask" aria-hidden="true" />
            ) : isItConsulting ? (
              <span className="service-card-icon-mask itconsulting-icon-mask" aria-hidden="true" />
            ) : isGraphicsDesign ? (
              <span className="service-card-icon-mask graphicsdesign-icon-mask" aria-hidden="true" />
            ) : (
              <IconComponent />
            )}
          </div>
          <h3 className="service-card-title">{service.title}</h3>
          <p className="service-card-desc">{service.shortDesc}</p>
          <div className="service-card-footer">
            <span className="service-card-cta">
              Learn More <FaArrowRight />
            </span>
          </div>
          <div className="service-card-glow" />
        </div>
      </Link>
    </ScrollReveal>
  );
}