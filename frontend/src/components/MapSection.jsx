import React from 'react';
import { motion } from 'framer-motion';
import { FiNavigation, FiLayers, FiSmartphone } from 'react-icons/fi';
import './MapSection.css';

const MapSection = () => {
  return (
    <section className="map-section" id="interactive-map">
      <div className="container map-section-grid">
        <div className="map-content-left">
          <motion.div 
            className="section-eyebrow"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ display: 'inline-block', marginBottom: '1rem', color: 'var(--accent-blue)', fontWeight: 600, letterSpacing: '1px', fontSize: '0.875rem', textTransform: 'uppercase' }}
          >
            INTERACTIVE EXPERIENCE
          </motion.div>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.2 }}
          >
            Immersive 3D Maps That Guide Every Step
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2rem' }}
          >
            Deliver seamless indoor and outdoor navigation experiences directly in the browser — no app downloads required.
          </motion.p>
          
          <motion.div 
            className="map-features-list"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="map-feature-item">
              <div className="feature-icon-small"><FiNavigation /></div>
              <span>Turn-by-turn routing</span>
            </div>
            <div className="map-feature-item">
              <div className="feature-icon-small"><FiLayers /></div>
              <span>Multi-floor awareness</span>
            </div>
            <div className="map-feature-item">
              <div className="feature-icon-small"><FiSmartphone /></div>
              <span>Mobile-first rendering</span>
            </div>
          </motion.div>

        </div>

        <div className="map-visual-right">
          <motion.div 
            className="map-container-wrapper"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="map-iframe-container">
              <iframe 
                src="https://map-viewer.situm.com/paathner_website_frame?wl=true&lng=en&building_id=19326&floor_id=66657" 
                title="Paathner Interactive 3D Map"
                allow="geolocation"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background glow effects */}
      <div className="glow-bg" style={{ top: '50%', background: 'radial-gradient(circle, rgba(14, 159, 142, 0.1) 0%, transparent 50%)' }}></div>
    </section>
  );
};

export default MapSection;
