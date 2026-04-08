'use client';

import Link from 'next/link';
import { FiHexagon, FiArrowRight } from 'react-icons/fi';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './ServicesSection.module.css';

const services = [
  {
    num: '01',
    icon: <FiHexagon size={24} />,
    title: 'Structural Steel\nFabrication',
    body: 'Custom structural steel components engineered to exact specifications. From beams to complex assemblies at any scale.',
    tag: 'Core Service',
  },
  {
    num: '02',
    icon: <FiHexagon size={24} />,
    title: 'Metal Works\n& Cladding',
    body: 'Precision sheet metal work, architectural cladding, and bespoke metal finishes for commercial and industrial projects.',
    tag: 'Façade',
  },
  {
    num: '03',
    icon: <FiHexagon size={24} />,
    title: 'Industrial\nEquipment',
    body: 'Heavy-duty manufacturing including pressure vessels, tanks, and process plant fabrications for major industry.',
    tag: 'Oil & Gas',
  },
  {
    num: '04',
    icon: <FiHexagon size={24} />,
    title: 'Pre-Engineered\nBuildings',
    body: 'Turnkey steel buildings designed and delivered for rapid deployment with maximum structural integrity.',
    tag: 'Fast-Track',
  },
  {
    num: '05',
    icon: <FiHexagon size={24} />,
    title: 'Maintenance\n& Repair',
    body: 'Comprehensive on-site and workshop maintenance, repair, and retrofitting services for existing structures.',
    tag: 'Ongoing',
  },
  {
    num: '06',
    icon: <FiHexagon size={24} />,
    title: 'Design &\nEngineering',
    body: 'In-house structural design, 3D modeling, shop drawings, and full project engineering by licensed professionals.',
    tag: 'In-House',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.bgGiant} aria-hidden="true">SERVICES</div>

      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <GSAPReveal delay={0.1}>
              <div className={styles.sectionLabel}>
                <span className={styles.labelLine} />
                <span className="label">What We Do</span>
              </div>
              <h2 className={styles.heading}>
                Comprehensive<br />
                <em className={styles.headingEm}>Steel Solutions</em>
              </h2>
            </GSAPReveal>
          </div>
          <div className={styles.headerRight}>
            <GSAPReveal delay={0.3}>
              <p className={styles.headerBody}>
                From design concept to final installation, our integrated capabilities
                ensure seamless delivery of every project — on schedule and to
                the highest quality standards.
              </p>
              <Link href="/fabrication-services" className="btn-outline">
                <span>All Services</span>
                <FiArrowRight size={18} style={{ marginLeft: '8px' }} />
              </Link>
            </GSAPReveal>
          </div>
        </div>

        {/* Cards Wrapper for Stagger */}
        <div className={styles.grid}>
          {services.map(({ num, title, body, tag }, i) => (
            <GSAPReveal 
              key={num} 
              delay={0.4 + (i * 0.1)} 
              y={30} 
              direction="left"
              duration={0.8}
            >
              <article className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.cardNum}>{num}</span>
                  <span className={styles.cardTag}>{tag}</span>
                </div>
                <div className={styles.cardBar} />
                <h3 className={styles.cardTitle}>
                  {title.split('\n').map((line, j) => (
                    <span key={j}>{line}<br /></span>
                  ))}
                </h3>
                <p className={styles.cardBody}>{body}</p>
                <div className={styles.cardArrow}>
                  Learn more <FiArrowRight size={16} style={{ marginLeft: '6px', verticalAlign: 'middle' }} />
                </div>
              </article>
            </GSAPReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
