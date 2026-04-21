'use client';

import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import './StatsCounter.css';

const stats = [
  { number: 500, suffix: '+', label: 'Projects Completed', icon: '🚀' },
  { number: 150, suffix: '+', label: 'Happy Clients', icon: '😊' },
  { number: 50, suffix: '+', label: 'Team Members', icon: '👨‍💻' },
  { number: 12, suffix: '+', label: 'Years Experience', icon: '⏱️' },
];

export default function StatsCounter() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="stats-section" ref={ref}>
      <div className="container">
        <div className="row">
          {stats.map((stat, i) => (
            <div key={i} className="col-6 col-lg-3">
              <motion.div
                className="stat-item"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <span className="stat-icon">{stat.icon}</span>
                <div className="stat-number">
                  {inView && (
                    <CountUp end={stat.number} duration={2.5} separator="," />
                  )}
                  <span>{stat.suffix}</span>
                </div>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}