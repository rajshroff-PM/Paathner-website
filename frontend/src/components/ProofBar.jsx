import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './ProofBar.css';

const AnimatedCounter = ({ value }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let startTime;
      const duration = 2000;
      
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);
        
        const easeOut = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
        setDisplayValue(Math.floor(easeOut * value));
        
        if (progress < duration) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(value);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return <span ref={ref}>{displayValue}</span>;
};

const ProofBar = () => {
  const stats = [
    { value: 120, suffix: '+', label: 'Venues Live' },
    { value: 5, suffix: 'M+', label: 'Navigations Served' },
    { value: 6, suffix: '', label: 'Industries Served' },
    { value: 7, prefix: '< ', suffix: ' Days', label: 'Average Deployment' }
  ];

  return (
    <section className="proof-bar">
      <div className="container">
        <div className="proof-grid">
          {stats.map((stat, index) => (
            <motion.div 
              className="proof-item"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="proof-value">
                {stat.prefix}
                <AnimatedCounter value={stat.value} />
                {stat.suffix}
              </div>
              <div className="proof-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofBar;
