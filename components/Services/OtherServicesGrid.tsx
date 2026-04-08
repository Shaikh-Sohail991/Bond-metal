'use client';

import React from 'react';
import Link from 'next/link';
import { FiSettings, FiEdit, FiTool, FiLayers, FiBox, FiLayout, FiShield, FiWind, FiArrowRight } from 'react-icons/fi';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './OtherServicesGrid.module.css';

const otherServices = [
  { icon: <FiSettings size={32} />, title: 'Sheet Metal Bending', slug: 'sheet-bending', desc: '10 TRUMPF press brakes operating 16 hours a day with 36 to 250 tons capacity.' },
  { icon: <FiEdit size={32} />, title: 'Sheet Rolling & Break Forming', slug: 'sheet-rolling', desc: 'Foremost company for steel plate rolling & structural steel rolling in Abu Dhabi.' },
  { icon: <FiTool size={32} />, title: 'Brackets Fabrication', slug: 'brackets-fabrication', desc: 'Personalized metal bracket manufacturing with CNC & Laser cutting.' },
  { icon: <FiShield size={32} />, title: 'Stainless Steel Fabrication', slug: 'stainless-steel-fabrication', desc: 'High-quality stainless steel fabrication and welding works.' },
  { icon: <FiLayers size={32} />, title: 'Glass Fabrication', slug: 'glass-fabrication', desc: 'Premier glass and aluminum company delivering innovative solutions across the UAE.' },
  { icon: <FiLayout size={32} />, title: 'Aluminium Fabrication', slug: 'aluminium-fabrication', desc: 'Comprehensive aluminium fabrication works in Abu Dhabi and UAE.' },
  { icon: <FiBox size={32} />, title: 'Bollard Design', slug: 'bollard-design', desc: 'Design and manufacture of high-quality bollards for safety and aesthetics.' },
  { icon: <FiWind size={32} />, title: 'Canopy Fabrication', slug: 'canopy-fabrication', desc: 'Custom canopy fabrication and installation across the UAE.' },
  { icon: <FiShield size={32} />, title: 'Handrails & Bollards', slug: 'handrails-bollards-installation', desc: 'Expert installation of high-quality handrails and bollards.' },
  { icon: <FiLayout size={32} />, title: 'Car Park & Tensile Shade', slug: 'car-park-shade', desc: 'Advanced sun protection systems and car park shades.' },
  { icon: <FiBox size={32} />, title: 'Pergola Making', slug: 'pergola-making', desc: 'Custom-designed pergolas for luxury outdoor living spaces.' },
  { icon: <FiTool size={32} />, title: 'Handrail Fabrication', slug: 'handrail-fabrication', desc: 'Specialized fabrication of stainless steel and mild steel handrails.' },
];

export default function OtherServicesGrid() {
  return (
    <section className={styles.otherServices}>
      <div className="container">
        <div className={styles.header}>
          <GSAPReveal type="left">
            <div>
              <span className="label-gold">Beyond Cladding</span>
              <h2 className={styles.title}>Our Fabrication <span className={styles.accent}>Services</span></h2>
              <p className={styles.subtitle}>
                Comprehensive metal fabrication and specialized engineering solutions 
                tailored to your project needs.
              </p>
            </div>
          </GSAPReveal>
        </div>

        <div className="responsive-column-grid">
          {otherServices.map((service, i) => (
            <GSAPReveal
              key={i}
              type="card"
              delay={0.1 + (i * 0.05)}
              duration={0.8}
              className={styles.cardReveal}
            >
              <div className={styles.card}>
                <div className={styles.iconWrap}>{service.icon}</div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.desc}</p>
                <Link href={`/services/${service.slug}`} className={styles.learnMore}>
                  Learn More <FiArrowRight size={16} style={{ marginLeft: '6px' }} />
                </Link>
              </div>
            </GSAPReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
