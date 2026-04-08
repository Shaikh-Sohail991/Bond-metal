import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';

import { FiShield, FiTarget, FiBox, FiLayers, FiActivity, FiSpeaker, FiArrowRight, FiPhone } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Glass Installation Services | Bondmetal UAE',
  description: 'Professional glass installation in Dubai and Abu Dhabi. We specialize in architectural glazing, tempered glass, and frameless systems.',
};

const features = [
  { icon: <FiShield />, title: 'Tempered Safety Glass', text: 'High-strength toughened glass for maximum safety and impact resistance.' },
  { icon: <FiTarget />, title: 'Crystal Clarity', text: 'Premium low-iron glass for superior optical clarity and aesthetic brilliance.' },
  { icon: <FiBox />, title: 'Frameless Systems', text: 'Modern frameless glass partitions, doors, and balustrades for a seamless look.' },
  { icon: <FiLayers />, title: 'Precision Fitting', text: 'Perfect alignment and measurement-driven installation by expert glaziers.' },
  { icon: <FiActivity />, title: 'Structural Glazing', text: 'Advanced structural glazing solutions for large-scale commercial facades.' },
  { icon: <FiSpeaker />, title: 'Acoustic Control', text: 'Laminated and double-glazed units for excellent sound insulation.' },
];

const process = [
  { step: '01', title: 'Consultation', desc: 'Understanding your design requirements and site specifics.' },
  { step: '02', title: 'Measurement', desc: 'Laser-accurate site measurements to ensure perfect fitment.' },
  { step: '03', title: 'Glass Preparation', desc: 'Custom cutting, tempering, and edge polishing in-house.' },
  { step: '04', title: 'Master Installation', desc: 'Expert on-site fitting with advanced suction and lifting gear.' },
];

export default function GlassInstallationPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span>
              <Link href="/installation">Installation</Link><span>/</span>
              <span>Glass Installation</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Glazing Solutions</span>
            </div>
            <h1 className={heroStyles.title}>
              Glass<br />
              <span className={heroStyles.titleEm}>Installation</span>
            </h1>
            <p className={heroStyles.desc}>
              Combining architectural elegance with structural integrity. 
              Our glass installation services set the standard for modern Dubai interiors and facades.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      {/* Image + Intro Section */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div style={{ position: 'relative', height: '500px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <Image 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000" 
                alt="Glass Installation Dubai" 
                fill 
                style={{ objectFit: 'cover' }} 
                sizes="50vw" 
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(212,168,67,0.1) 0%, transparent 60%)' }} />
            </div>
            <div>
              <div className={heroStyles.sectionLabel}>
                <span className={heroStyles.labelLine} />
                <span className="label">Premium Glazing</span>
              </div>
              <h2 className={heroStyles.sectionHeading}>Precision <em>Glazing Works</em></h2>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '20px' }}>
                At Bondmetal, we understand that glass is more than just a transparent barrier; it is a key element of modern architectural expression. 
                Our team provides end-to-end glass solutions, from conceptual design to final installation.
              </p>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '32px' }}>
                Whether it is a 15-meter curtain wall or a bespoke interior glass partition, we apply the same level of care and precision, 
                ensuring every pane is perfectly aligned and safely secured.
              </p>
              <Link href="/contact" className="btn-primary"><span>Book a Site Visit</span><span>→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className={heroStyles.whySection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <div className={heroStyles.sectionLabel} style={{ justifyContent: 'center' }}>
              <span className={heroStyles.labelLine} /><span className="label">Our Expertise</span><span className={heroStyles.labelLine} />
            </div>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Professional <em>Glass Services</em></h2>
          </div>
          <div className={heroStyles.benefitsGrid}>
            {features.map(({ icon, title, text }) => (
              <div key={title} className={heroStyles.benefitCard}>
                <span className={heroStyles.benefitIcon}>{icon}</span>
                <h3 className={heroStyles.benefitTitle}>{title}</h3>
                <p className={heroStyles.benefitText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Installation <em>Lifecycle</em></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {process.map(({ step, title, desc }) => (
              <div key={step} style={{ textAlign: 'center', padding: '32px 20px', background: 'var(--dark-2)', border: '1px solid rgba(212,168,67,0.1)', borderRadius: '12px' }}>
                <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '48px', color: 'var(--gold)', opacity: 0.3, lineHeight: 1, marginBottom: '16px' }}>{step}</div>
                <h3 style={{ fontFamily: 'var(--font-condensed)', fontSize: '16px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--white)', marginBottom: '10px' }}>{title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--silver)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={heroStyles.ctaSection}>
        <div className="container">
          <div className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Ready to enhance your space with glass?</h2>
            <p className={heroStyles.ctaBody}>Our experts are ready to provide a free consultation and estimate for your project.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary">
                <span>Get a Free Quote</span>
                <FiArrowRight style={{ marginLeft: '8px' }} />
              </Link>
              <a href="tel:+971504132803" className="btn-outline">
                <FiPhone style={{ marginRight: '8px' }} />
                <span>+971 50 413 2803</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
