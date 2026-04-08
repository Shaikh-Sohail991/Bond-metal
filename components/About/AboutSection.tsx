'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import GSAPReveal from '@/components/ui/GSAPReveal';
import styles from './AboutSection.module.css';

const features = [
  'Most Successful Leading ACP Cladding Company',
  'Expertise in ACP, Aluminium & SS Cladding',
  'State-of-the-art Fabrication Technology',
  'Highly Skilled Installation Teams',
];

export default function AboutSection() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className="responsive-grid">
          
          {/* Image Side - Slides from LEFT */}
          <GSAPReveal type="image" className={styles.imgSide}>
            <div className={styles.imgWrap}>
              <Image
                src="https://bondmetal.ae/wp-content/uploads/2023/02/CP-22-1-1024x972.webp"
                alt="Bondmetal Project"
                fill
                className={styles.mainImg}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <div className={styles.imgOverlay} />
            </div>

            {/* Experience Card */}
            <div className={styles.experienceCard}>
              <span className={styles.expNum}>15+</span>
              <span className={styles.expText}>Years of<br />Excellence in UAE</span>
            </div>
          </GSAPReveal>

          {/* Text Side - Slides from RIGHT */}
          <div className="responsive-content-wrap">
            <GSAPReveal type="right">
              <span className="label-gold">About Bondmetal Fabrication</span>
              <h2 className={styles.heading}>
                Most Successful Leading <span className={styles.accent}>ACP Cladding</span> Company In Dubai UAE
              </h2>
            </GSAPReveal>
            
            <GSAPReveal type="right" delay={0.1}>
              <p className={styles.body}>
                Bond Metal Fabrication LLC specializes in ACP cladding in Dubai. Our expertise in 
                ACP cladding projects is unmatched, supported by cutting-edge technology and 
                skilled installation teams. We prioritize quality work and timely project completion.
              </p>
            </GSAPReveal>
            
            <GSAPReveal type="right" delay={0.2}>
              <p className={styles.body}>
                We are known for our commitment to excellence and innovation in the field of 
                metal fabrication and facade solutions across the United Arab Emirates.
              </p>
            </GSAPReveal>

            <div className={styles.features}>
              {features.map((feature, i) => (
                <GSAPReveal key={i} type="card" delay={0.3 + (i * 0.1)}>
                  <div className={styles.feature}>
                    <CheckCircle2 className={styles.featureIcon} size={20} />
                    <span>{feature}</span>
                  </div>
                </GSAPReveal>
              ))}
            </div>

            <GSAPReveal type="button" delay={0.8}>
              <div className={styles.actions}>
                <Link href="/about" className="btn-premium" style={{ marginTop: '16px' }}>
                  <span>Learn More About Us</span>
                </Link>
              </div>
            </GSAPReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
