'use client';

import React from 'react';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './ClientsSection.module.css';

const clients = [
  'Notredame Metal Construction LLC',
  'Sixconstruct',
  'China State Construction',
  'Bright Accord General Contracting LLC',
  'Al Feras General Contracting LLC',
  'Al Tayar Stocks LLC',
  'Aathy Contracts',
  'Cicon Metal Industries',
  'Al Jabar Aluminium LLC',
  'Airolink Building Contracting LLC',
  'Spark Metal Contracting',
  'Core Metal Construction'
];

export default function ClientsSection() {
  return (
    <section className={styles.clients}>
      <div className="container">
        <div className={styles.header}>
          <GSAPReveal type="center">
            <div>
              <span className="label-gold">Partnerships</span>
              <h2 className={styles.title}>Our Top <span className={styles.accent}>Clients</span></h2>
              <div className={styles.divider} />
            </div>
          </GSAPReveal>
        </div>

        <div className={styles.grid}>
          {clients.map((client, i) => (
            <GSAPReveal 
              key={i} 
              type="card"
              delay={0.1 + (i * 0.05)} 
              className={styles.clientItem}
            >
              <span className={styles.clientName}>{client}</span>
            </GSAPReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
