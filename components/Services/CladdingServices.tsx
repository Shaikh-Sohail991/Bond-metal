'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './CladdingServices.module.css';

const services = [
  {
    title: 'ACP Cladding',
    desc: 'Expertise in Aluminum Composite Panel cladding with precision and high-quality finish for commercial and residential buildings.',
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.jpg',
    link: '/acp-cladding'
  },
  {
    title: 'Aluminium Cladding',
    desc: 'Durable and aesthetic aluminium cladding solutions designed for longevity and modern architectural requirements.',
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/CP-22-2-1024x971.webp',
    link: '/aluminium-cladding'
  },
  {
    title: 'Stainless Steel Cladding',
    desc: 'High-end stainless steel cladding services providing an ultra-modern, industrial look with exceptional durability.',
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.38.jpg',
    link: '/stainless-steel-cladding'
  }
];

export default function CladdingServices() {
  return (
    <section className={styles.services}>
      <div className="container">
        <div className={styles.header}>
          <GSAPReveal type="center">
            <span className="label-gold">Our Specialist Services</span>
            <h2 className={styles.title}>Facade & <span className={styles.accent}>Cladding</span> Solutions</h2>
            <p className={styles.subtitle}>
              We are a leading provider of professional cladding services across the UAE, 
              delivering precision and quality in every project.
            </p>
          </GSAPReveal>
        </div>

        <div className={styles.grid}>
          {services.map((service, i) => (
            <GSAPReveal
              key={i}
              type="card"
              delay={i * 0.1}
              className={styles.card}
            >
              <div className={styles.imgWrap}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className={styles.img}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className={styles.overlay} />
              </div>
              
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.desc}</p>
                <Link href={service.link} className={styles.cardLink}>
                  <span>Read More</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </GSAPReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
