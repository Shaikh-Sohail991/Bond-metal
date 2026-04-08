import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { FiBriefcase, FiZap, FiGrid, FiTool, FiPhone, FiArrowRight } from 'react-icons/fi';
import heroStyles from '@/styles/pageHero.module.css';
import styles from './services.module.css';
import GSAPReveal from '@/components/ui/GSAPReveal';

export const metadata: Metadata = {
  title: 'Services | Bond Metal Fabrication',
  description:
    'Explore the full range of cladding, glass installation, and fabrication services offered by Bond Metal L.L.C across the UAE.',
};

const services = [
  {
    id: 'acp-cladding',
    icon: <FiBriefcase />,
    title: 'ACP & Aluminium Cladding',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    summary: 'High-quality Aluminium Composite Panel (ACP) cladding for commercial and residential buildings.',
    features: [
      'Aluminium Composite Panels (ACP)',
      'Aluminium Cladding Works',
      'Façade Cladding Solutions',
      'Skilled installation teams',
      'Modern architectural finishes',
    ],
  },
  {
    id: 'stainless-steel',
    icon: <FiZap />,
    title: 'Stainless Steel Cladding',
    img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80',
    summary: 'Premium stainless steel cladding services for durable and modern architectural applications.',
    features: [
      'Custom Stainless Steel Cladding',
      'Stainless Steel Fabrication',
      'Mass production capabilites',
      'High resistance and durability',
      'Tailored for aesthetic facades',
    ],
  },
  {
    id: 'glass-works',
    icon: <FiGrid />,
    title: 'Aluminium & Glass Works',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    summary: 'State-of-the-art aluminum and glass installation and fabrication works.',
    features: [
      'Glass Installation in Dubai & Abu Dhabi',
      'Aluminium Doors and Windows',
      'Glass Fabrication',
      'Sky Lights & Canopies',
      'Custom glass façade projects',
    ],
  },
  {
    id: 'metal-fabrication',
    icon: <FiTool />,
    title: 'Metal Fabrication',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    summary: 'Comprehensive metal works including bending, rolling, and custom fabrication in UAE.',
    features: [
      'Sheet Bending and Rolling',
      'Brackets Fabrication',
      'Handrails and Bollards',
      'Car Park Shade structures',
      'Pergolas and space frames',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <GSAPReveal type="center">
              <nav className={heroStyles.crumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span>Services</span>
              </nav>
              <div className={heroStyles.eyebrow}>
                <span className={heroStyles.eyebrowLine} />
                <span className="label">What We Do</span>
              </div>
              <h1 className={heroStyles.title}>
                Our<br />
                <span className={heroStyles.titleEm}>Services</span>
              </h1>
              <p className={heroStyles.desc}>
                Comprehensive metal fabrication, architectural cladding, and glass solutions — backed by over 15 years
                of Gulf expertise.
              </p>
            </GSAPReveal>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      <section className={styles.listing}>
        <div className="container">
          <div className={styles.serviceList}>
            {services.map(({ id, icon, title, img, summary, features }, i) => (
              <article key={id} id={id} className={styles.serviceItem}>
                <div className={`${styles.serviceGrid} ${i % 2 === 1 ? styles.reversed : ''}`}>
                  <GSAPReveal type="image" className={styles.serviceImg}>
                    <Image
                      src={img}
                      alt={title}
                      fill
                      className={styles.img}
                      sizes="(max-width: 900px) 100vw, 50vw"
                    />
                    <div className={styles.imgOverlay} />
                    <span className={styles.serviceNum}>{String(i + 1).padStart(2, '0')}</span>
                  </GSAPReveal>

                  <GSAPReveal type="right" className={styles.serviceContent}>
                    <span className={styles.svcIcon}>{icon}</span>
                    <h2 className={styles.svcTitle}>{title}</h2>
                    <p className={styles.svcSummary}>{summary}</p>
                    <ul className={styles.featureList}>
                      {features.map(f => (
                        <li key={f} className={styles.featureItem}>
                          <span className={styles.featureTick}>✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <GSAPReveal type="button" delay={0.2}>
                      <Link href="/contact" className="btn-primary">
                        <span>Request a Quote</span>
                        <FiArrowRight style={{ marginLeft: '8px' }} />
                      </Link>
                    </GSAPReveal>
                  </GSAPReveal>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className={styles.ctaBand}>
        <div className="container">
          <GSAPReveal type="center" className={styles.ctaInner}>
            <h2 className={styles.ctaHeading}>
              Need a custom solution?
            </h2>
            <p className={styles.ctaBody}>
              Our engineering team will work with you from concept to completion.
            </p>
            <div className={styles.ctaActions}>
              <GSAPReveal type="button" delay={0.2}>
                <Link href="/contact" className="btn-primary">
                  <span>Talk to an Engineer</span>
                  <FiArrowRight style={{ marginLeft: '8px' }} />
                </Link>
              </GSAPReveal>
              <GSAPReveal type="button" delay={0.4}>
                <a href="tel:+971501234567" className="btn-outline">
                  <FiPhone size={18} style={{ marginRight: '8px' }} />
                  <span>+971 50 123 4567</span>
                </a>
              </GSAPReveal>
            </div>
          </GSAPReveal>
        </div>
      </section>
    </>
  );
}
