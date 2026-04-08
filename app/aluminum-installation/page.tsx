import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';

import { FiLayers, FiSettings, FiGrid, FiFeather, FiArrowRight, FiPhone, FiTarget } from 'react-icons/fi';
import { GiIBeam } from 'react-icons/gi';

export const metadata: Metadata = {
  title: 'Aluminium Installation Services | Bondmetal UAE',
  description: 'Expert aluminium window, door, and facade installation in Dubai. We provide high-quality aluminium architectural solutions for all environments.',
};

const features = [
  { icon: <FiLayers />, title: 'Curtain Wall Facades', text: 'Full architectural facade systems, expertly aligned for large-scale structural performance.' },
  { icon: <FiSettings />, title: 'Doors & Windows', text: 'High-precision installation of sliding doors, thermally-broken windows, and commercial entryways.' },
  { icon: <GiIBeam />, title: 'Aluminium Framing', text: 'Structural framing for skylights, canopies, and industrial enclosures with extreme precision.' },
  { icon: <FiFeather />, title: 'Lightweight & Durable', text: 'Low structural loading combined with exceptional longevity in harsh desert environments.' },
  { icon: <FiGrid />, title: 'Modular Systems', text: 'Standardized and custom-built profiles to meet any architectural design requirement.' },
  { icon: <FiTarget />, title: 'Perfect Sealing', text: 'High-quality EPDM gaskets and silicone seals to ensure water-tight and airtight results.' },
];

const process = [
  { step: '01', title: 'Site Inspection', desc: 'Detailed analysis of structural points and load capacities.' },
  { step: '02', title: 'Shop Drawings', desc: 'Precision engineering drawings created to match architectural specifications.' },
  { step: '03', title: 'Sub-frame Prep', desc: 'Installation of robust anchoring systems and thermal barriers.' },
  { step: '04', title: 'Profile Erection', desc: 'Sectional assembly and glazing installation by our certified field teams.' },
];

export default function AluminiumInstallationPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span>
              <Link href="/installation">Installation</Link><span>/</span>
              <span>Aluminium Installation</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Aluminium Excellence</span>
            </div>
            <h1 className={heroStyles.title}>
              Aluminium<br />
              <span className={heroStyles.titleEm}>Installation</span>
            </h1>
            <p className={heroStyles.desc}>
              Lightweight, corrosion-resistant, and aesthetically superior. 
              Our aluminium field teams deliver flawless facade and glazing installations for residential and commercial landmarks.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      {/* Intro Section */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div style={{ position: 'relative', height: '480px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <Image 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1000&q=80" 
                alt="Aluminium Facade Installation" 
                fill 
                style={{ objectFit: 'cover' }} 
                sizes="50vw" 
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(212,168,67,0.1) 0%, transparent 60%)' }} />
            </div>
            <div>
              <div className={heroStyles.sectionLabel}>
                <span className={heroStyles.labelLine} />
                <span className="label">The Modern Build</span>
              </div>
              <h2 className={heroStyles.sectionHeading}>Aluminium <em>Structural Work</em></h2>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '20px' }}>
                Aluminium is the backbone of modern architectural facades. At Bondmetal, we combine advanced material science with artisanal craftsmanship 
                to install systems that are as durable as they are beautiful.
              </p>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '32px' }}>
                Our field services team specializes in large-scale commercial curtain walls, sleek storefronts, and premium residential window systems, 
                always adhering to international building codes and UAE fire-safety standardizations.
              </p>
              <Link href="/contact" className="btn-primary"><span>Request a Consultation</span><span>→</span></Link>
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
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Specialized <em>Aluminium Services</em></h2>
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
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Field <em>Operations</em></h2>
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
            <h2 className={heroStyles.ctaHeading}>Planning your next project?</h2>
            <p className={heroStyles.ctaBody}>Contact us for expert guidance on aluminium installation and facade design.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary">
                <span>Contact Specialists</span>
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
