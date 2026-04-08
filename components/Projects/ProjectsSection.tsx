'use client';

import Image from 'next/image';
import Link from 'next/link';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './ProjectsSection.module.css';

const projects = [
  {
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    cat: 'High-Rise Structure',
    title: 'Dubai Business Bay Tower',
    location: 'Dubai, UAE',
    year: '2023',
    size: 'large',
  },
  {
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    cat: 'Industrial Plant',
    title: 'Jebel Ali Refinery Complex',
    location: 'Jebel Ali, UAE',
    year: '2022',
    size: 'small',
  },
  {
    img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80',
    cat: 'Fabrication Works',
    title: 'Abu Dhabi LNG Terminal',
    location: 'Abu Dhabi, UAE',
    year: '2023',
    size: 'small',
  },
  {
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    cat: 'Steel Structure',
    title: 'Riyadh Metro Station',
    location: 'Riyadh, KSA',
    year: '2022',
    size: 'small',
  },
  {
    img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80',
    cat: 'Warehouse & Logistics',
    title: 'Sharjah Logistics Hub',
    location: 'Sharjah, UAE',
    year: '2023',
    size: 'large',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <GSAPReveal direction="right">
            <div>
              <div className={styles.sectionLabel}>
                <span className={styles.labelLine} />
                <span className="label">Our Work</span>
              </div>
              <h2 className={styles.heading}>
                Landmark<br />
                <em className={styles.headingEm}>Projects</em>
              </h2>
            </div>
          </GSAPReveal>
          <GSAPReveal direction="left" delay={0.2}>
            <div className={styles.headerMeta}>
              <span className={styles.projectCount}>850+ Projects</span>
              <Link href="/projects" className="btn-outline">
                <span>Full Portfolio</span>
                <span>→</span>
              </Link>
            </div>
          </GSAPReveal>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {projects.map(({ img, cat, title, location, year, size }, i) => (
            <GSAPReveal key={title} delay={0.3 + (i * 0.1)} y={30} className={`${styles.card} ${size === 'large' ? styles.large : ''}`}>
              <article className={styles.cardInner}>
                <div className={styles.imgOverflow}>
                  <div className={styles.imgWrap}>
                    <Image
                      src={img}
                      alt={title}
                      fill
                      className={styles.cardImg}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    />
                  </div>
                </div>
                <div className={styles.cardShade} />
                <div className={styles.cardInfo}>
                  <p className={styles.cardCat}>{cat}</p>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <div className={styles.cardMeta}>
                    <span>{location}</span>
                    <span className={styles.metaDot} />
                    <span>{year}</span>
                  </div>
                </div>
                <div className={styles.cardHover}>
                  <span className={styles.hoverArrow}>→</span>
                </div>
              </article>
            </GSAPReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
