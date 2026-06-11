import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`navbar ${scrolled ? 'scrolled glass-panel' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container nav-container">
        <div className="logo">
          <img src="/images/logo.svg" alt="Paathner Logo" style={{ height: '32px' }} />
        </div>

        <nav className="desktop-nav">
          <ul>
            <li><a href="#products">Products</a></li>
            <li><a href="#how-it-works">How it Works</a></li>
            <li><a href="#industries">Industries</a></li>
            <li><a href="#resources">Resources</a></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button className="btn-secondary nav-login">Login</button>
          <button className="btn-primary">Book a Demo</button>
        </div>

        <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-menu glass-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <ul>
              <li><a href="#products" onClick={() => setMobileMenuOpen(false)}>Products</a></li>
              <li><a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it Works</a></li>
              <li><a href="#industries" onClick={() => setMobileMenuOpen(false)}>Industries</a></li>
              <li><a href="#resources" onClick={() => setMobileMenuOpen(false)}>Resources</a></li>
              <li><button className="btn-secondary full-width mt-4">Login</button></li>
              <li><button className="btn-primary full-width mt-2">Book a Demo</button></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
