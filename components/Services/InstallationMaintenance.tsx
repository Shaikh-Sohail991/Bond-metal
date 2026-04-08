'use client';

import React from 'react';
import Image from 'next/image';
import { Hammer, Drill, ShieldCheck } from 'lucide-react';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './InstallationMaintenance.module.css';

const installationServices = [
  { 
    title: 'Glass & Aluminum', 
    desc: 'Expert installation of glass facades and aluminium frameworks with highest precision.',
    icon: <Hammer size={24} /> 
  },
  { 
    title: 'ACP & Metal Cladding', 
    desc: 'Specialized installation teams for Aluminum Composite Panels and decorative metal cladding.',
    icon: <Drill size={24} /> 
  },
  { 
    title: 'Handrails & Bollards', 
    desc: 'Professional installation and periodic maintenance of safety handrails and bollards.',
    icon: <ShieldCheck size={24} /> 
  },
];

export default function InstallationMaintenance() {
  return (
    <section className={styles.install}>
      <div className="container">
        <div className="responsive-grid">
          
          {/* Content Side - Slides from LEFT */}
          <div className="responsive-content-wrap">
            <GSAPReveal type="left">
              <span className="label-gold">Expert Execution</span>
              <h2 className={styles.title}>Installation & <br /><span className={styles.accent}>Maintenance</span></h2>
              <p className={styles.subtitle}>
                Our commitment doesn&apos;t end at fabrication. We provide end-to-end 
                installation services and ongoing maintenance to ensure your facade 
                remains in pristine condition for years to come.
              </p>
            </GSAPReveal>

            <div className={styles.items}>
              {installationServices.map((service, i) => (
                <GSAPReveal key={i} type="card" delay={0.2 + (i * 0.1)}>
                  <div className={styles.item}>
                    <div className={styles.iconWrap}>{service.icon}</div>
                    <div className={styles.itemText}>
                      <h3 className={styles.itemTitle}>{service.title}</h3>
                      <p className={styles.itemDesc}>{service.desc}</p>
                    </div>
                  </div>
                </GSAPReveal>
              ))}
            </div>
            
            <GSAPReveal type="button" delay={0.6}>
              <div className={styles.cta}>
                <a href="/contact" className="btn-premium" style={{ marginTop: '16px' }}>Schedule Maintenance</a>
              </div>
            </GSAPReveal>
          </div>

          {/* Image Side - Slides from RIGHT (using type="image" which slides from LEFT by default, but I'll use type="right" and manual scale if needed, or just type="right") */}
          <GSAPReveal type="image" className="responsive-image-wrap">
            <div className={styles.imgWrap}>
              <Image 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop"
                alt="Installation Site"
                fill
                className={styles.img}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className={styles.accentBox}>
                <span className={styles.accentText}>Quality Guaranteed</span>
              </div>
            </div>
          </GSAPReveal>

        </div>
      </div>
    </section>
  );
}
