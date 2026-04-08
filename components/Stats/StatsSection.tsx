'use client';

import React from 'react';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './StatsSection.module.css';

const stats = [
  { label: "Client's Satisfaction", value: '100', suffix: '%' },
  { label: 'Successful Projects', value: '1500', suffix: '+' },
  { label: 'Awards & Recognition', prefix: '+', value: '78', suffix: '' },
  { label: 'Years Of Experience', value: '15', suffix: '+' },
];

export default function StatsSection() {
  return (
    <section className={styles.stats}>
      <div className="container">
        <div className={styles.grid}>
          {stats.map((stat, i) => (
            <GSAPReveal 
              key={i} 
              type="card"
              delay={i * 0.1} 
              className={styles.statItem}
            >
              <div className={styles.numberRow}>
                {stat.prefix && <span className={styles.prefix}>{stat.prefix}</span>}
                <span className={styles.number}>{stat.value}</span>
                {stat.suffix && <span className={styles.suffix}>{stat.suffix}</span>}
              </div>
              <h3 className={styles.label}>{stat.label}</h3>
            </GSAPReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
