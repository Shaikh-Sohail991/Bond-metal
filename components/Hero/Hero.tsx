'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import ThreeBackground from '@/components/ui/ThreeBackground';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './Hero.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;

    // Parallax effect
    gsap.to(bg, {
      y: '20%',
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Hero">
      {/* Three.js Subtle Background Layer */}
      <ThreeBackground />

      {/* Background with GSAP Parallax */}
      <div className={styles.bg}>
        <div ref={bgRef} className={styles.bgParallax}>
          <Image
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=90"
            alt="Industrial steel fabrication facility"
            fill
            priority
            className={styles.bgImg}
            sizes="100vw"
          />
        </div>
        <div className={styles.overlay} />
        <div className={styles.noiseTex} />
      </div>

      {/* Animated grid lines */}
      <div className={styles.gridLines} aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <span key={i} className={styles.gridLine} />
        ))}
      </div>

      <div className={styles.cornerTL} aria-hidden="true" />
      <div className={styles.cornerBR} aria-hidden="true" />

      {/* Content with GSAP Reveals */}
      <div className={styles.content}>
        <div className="container">
          <div className={styles.inner}>
            <div className={styles.textBlock}>
              
              <GSAPReveal delay={0.2}>
                <div className={styles.tagline}>
                  <span className={styles.taglinePill}>Est. 2004 — Dubai, UAE</span>
                  <span className={styles.taglineDivider} />
                  <span className={styles.taglineSub}>ISO 9001:2015 Certified</span>
                </div>
              </GSAPReveal>

              <GSAPReveal delay={0.4} y={60}>
                <h1 className={styles.headline}>
                  <span className={styles.headlineSm}>We Build</span>
                  <span className={styles.headlineXL}>STEEL</span>
                  <span className={styles.headlineMd}>
                    <em>Structures</em> that
                  </span>
                  <span className={styles.headlineLg}>ENDURE</span>
                </h1>
              </GSAPReveal>

              <GSAPReveal delay={0.6}>
                <p className={styles.subtitle}>
                  Premier structural steel fabrication and engineering solutions.
                  Trusted by industry leaders across the UAE & GCC for 20 years.
                </p>
              </GSAPReveal>

              <GSAPReveal delay={0.8} y={30}>
                <div className={styles.actions}>
                  <Link href="/projects" className="btn-primary">
                    <span>View Portfolio</span>
                    <FiArrowRight style={{ marginLeft: '8px' }} />
                  </Link>
                  <Link href="/contact" className="btn-outline">
                    <span>Get a Quote</span>
                  </Link>
                  <a href="tel:+971501234567" className={styles.phoneLink}>
                    <span className={styles.phoneDot} />
                    <span>+971 50 123 4567</span>
                  </a>
                </div>
              </GSAPReveal>
            </div>

            {/* Stats GSAP Reveal */}
            <GSAPReveal delay={1} className={styles.statsSide}>
              <aside aria-label="Key statistics">
                {[
                  { num: '20', unit: '+', label: 'Years' },
                  { num: '850', unit: '+', label: 'Projects' },
                  { num: '12', unit: '', label: 'Countries' },
                  { num: '99', unit: '%', label: 'Satisfaction' },
                ].map(({ num, unit, label }) => (
                  <div key={label} className={styles.statItem}>
                    <span className={styles.statNum}>{num}<sup>{unit}</sup></span>
                    <span className={styles.statLabel}>{label}</span>
                  </div>
                ))}
              </aside>
            </GSAPReveal>

          </div>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollMouse}>
          <span className={styles.scrollWheel} />
        </div>
        <span className={styles.scrollText}>Scroll</span>
      </div>

      <GSAPReveal delay={1.2} y={20} className={styles.bottomStrip}>
        <div className="container">
          <div className={styles.bottomStripInner}>
            {['Structural Fabrication', 'Pre-Engineered Buildings', 'Industrial Equipment', 'Metal Works & Cladding'].map((item, i) => (
              <div key={item} className={styles.stripItem}>
                {i > 0 && <span className={styles.stripDivider} />}
                <span className={styles.stripDot} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </GSAPReveal>
    </section>
  );
}
