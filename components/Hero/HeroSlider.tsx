'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import styles from './HeroSlider.module.css';

const slides = [
  {
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.jpg',
    title: 'BOND METAL FABRICATION LLC',
    subtitle: 'Leading Facade Cladding Service Provider',
    description: 'Specializing in ACP, Aluminium, and Stainless Steel cladding projects across the UAE with precision engineering.',
    cta: 'Explore Our Services',
    link: '/cladding-services'
  },
  {
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.38.jpg',
    title: 'Precision Metal Engineering',
    subtitle: 'Excellence in Fabrication',
    description: 'From sheet bending to complex structural works, we deliver quality that stands the test of time.',
    cta: 'View Projects',
    link: '/projects'
  },
  {
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.3.jpg',
    title: 'Architectural Solutions',
    subtitle: 'Modern Designs, Expert Execution',
    description: 'Transforming architectural visions into reality with innovative cladding and fabrication techniques.',
    cta: 'Get In Touch',
    link: '/contact'
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className={styles.hero}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className={styles.slide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <div className={styles.overlay} />
          <motion.div 
            className={styles.bgImage}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear" }}
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />

          <div className={`container ${styles.content}`}>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span className={styles.subtitle}>{slides[current].subtitle}</span>
              <h1 className={styles.title}>
                {slides[current].title.split(' ').map((word, i) => (
                  <span key={i}>
                    {word === 'METAL' || word === 'FABRICATION' ? (
                      <span className={styles.accent}>{word} </span>
                    ) : (
                      word + ' '
                    )}
                  </span>
                ))}
              </h1>
              <p className={styles.desc}>{slides[current].description}</p>
              
              <div className={styles.actions}>
                <a href={slides[current].link} className="btn-premium">
                  <span>{slides[current].cta}</span>
                  <ArrowRight size={18} />
                </a>
                <a href="/contact" className="btn-outline">
                  <span>Request Quote</span>
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className={styles.controls}>
        <button onClick={prev} className={styles.controlBtn} aria-label="Previous slide">
          <ChevronLeft size={24} />
        </button>
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)}
              className={`${styles.dot} ${current === i ? styles.activeDot : ''}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button onClick={next} className={styles.controlBtn} aria-label="Next slide">
          <ChevronRight size={24} />
        </button>
      </div>
      
      {/* Scroll Hint */}
      <div className={styles.scrollHint}>
        <div className={styles.mouse}>
          <div className={styles.wheel} />
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
}
