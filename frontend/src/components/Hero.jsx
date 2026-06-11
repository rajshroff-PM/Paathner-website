import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiArrowDown } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Option A (Recommended from copy deck)
  return (
    <section className="hero-section">
      <div className="glow-bg"></div>

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.1 }}
        >
          <motion.div
            className="hero-badge glass-panel"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="badge-dot"></span> Indoor Navigation, Reimagined
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Every Visitor <br /> Finds Their Way.
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Paathner brings turn-by-turn indoor navigation to malls, hospitals, airports and campuses — through interactive kiosks, QR codes and a mobile app. <span className="highlight">No GPS. No confusion. From day one.</span>
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <button className="btn-primary">
              Book a Free Demo <FiArrowRight />
            </button>
            <a href="#how-it-works" className="secondary-link">
              See How It Works <FiArrowDown />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{ y: y1 }}
          initial={{ x: 40 }}
          animate={{ x: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <motion.div
            className="hero-image-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/images/Hero_section_mobile_phone_mockup.png" alt="Interactive Indoor Map" className="hero-main-img" />
          </motion.div>

          <div className="floating-card glass-panel card-1">
            <div className="card-icon">📍</div>
            <div>
              <div className="card-title">Turn-by-turn</div>
              <div className="card-subtitle">Live routing</div>
            </div>
          </div>

          <div className="floating-card glass-panel card-2">
            <div className="card-icon">📱</div>
            <div>
              <div className="card-title">Zero Apps</div>
              <div className="card-subtitle">QR accessible</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
