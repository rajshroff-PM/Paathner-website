import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiMonitor, FiSmartphone, FiMaximize } from 'react-icons/fi';
import './Products.css';

const ProductFeature = ({ title, description, icon, index }) => {
  return (
    <motion.div 
      className="product-feature glass-panel"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="feature-icon">{icon}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </motion.div>
  );
};

const Products = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section className="products-section" id="products" ref={containerRef}>
      <div className="container">
        <div className="section-header">
          <motion.div 
            className="section-eyebrow"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            HOW VISITORS NAVIGATE YOUR VENUE
          </motion.div>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            One Platform. <br/> Three Ways to Get There.
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Paathner works however your venue and visitors prefer. You don't choose one. You deploy what fits.
          </motion.p>
        </div>
        
        <div id="route-gap-2" style={{ height: '5rem', width: '100%' }}></div>

        <div className="products-grid">
          <ProductFeature 
            index={0}
            icon={<FiMonitor size={32} color="var(--accent-blue)" />}
            title="Interactive Kiosks"
            description="A floor-standing interactive kiosk at your entrance. Visitors tap their destination — the kiosk draws the route on an interactive 3D map."
          />
          <ProductFeature 
            index={1}
            icon={<FiMaximize size={32} color="var(--accent-teal)" />}
            title="QR-Based Navigation"
            description="Place a Paathner QR code anywhere. Visitors scan and instantly get turn-by-turn directions in their browser. Nothing to install."
          />
          <ProductFeature 
            index={2}
            icon={<FiSmartphone size={32} color="var(--accent-orange)" />}
            title="Mobile App (Dynamic)"
            description="Real-Time. Turn-by-Turn. In Their Pocket. Powered by Bluetooth beacons and Wi-Fi positioning."
          />
        </div>
        
        <div id="route-gap-3" style={{ height: '8rem', width: '100%' }}></div>
        
        {/* Sticky Scroll Showcase mimicking dropship.io */}
        <div className="sticky-showcase">
           <div className="sticky-content">
             <motion.h3 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
             >
               The First Thing They See.
             </motion.h3>
             <motion.p
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
             >
               No staff required. No app download. Built for shopping malls, hospitals, airports, and campuses.
             </motion.p>
             <ul className="feature-list">
               <li>✓ Interactive 3D maps</li>
               <li>✓ Print / SMS route</li>
               <li>✓ Multilingual</li>
             </ul>
           </div>
           
           <div className="sticky-visual">
             <motion.div 
               className="visual-card glass-panel"
               style={{ y: yBg }}
             >
                <img src="/images/qr_scan.png" alt="QR Navigation" className="sticky-img" />
             </motion.div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Products;
