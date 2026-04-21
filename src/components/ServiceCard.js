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

  return (
    <ScrollReveal animation="fadeUp" delay={index * 0.1}>
      <Link href={`/service/${service.slug}`} className="service-card-link">
        <div className="service-card" style={{ '--card-color': service.color }}>
          <div className="service-card-icon">
            <IconComponent />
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