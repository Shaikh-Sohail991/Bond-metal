import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';

import { FiHome, FiShield, FiSettings, FiMaximize, FiCloudRain, FiStar, FiArrowRight, FiPhone } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Metal Cladding & Façade Installation | Bondmetal UAE',
  description: 'Expert installation of ACP, stainless steel, and powder-coated metal cladding across Dubai and Abu Dhabi. UAE Civil Defence compliant systems.',
};

const features = [
  { icon: <FiHome />, title: 'Facade Engineering', text: 'Full facade solution, from sub-frame structure to final metal panel installation.' },
  { icon: <FiShield />, title: 'UCD Compliant', text: 'All cladding installations meet UAE Civil Defence fire safety regulations for A2 non-combustible panels.' },
  { icon: <FiSettings />, title: 'Sub-frame Anchorage', text: 'Heavy-duty structural anchoring to ensure facade stability in all weather conditions.' },
  { icon: <FiMaximize />, title: 'Geometric Precision', text: 'Complex 3D facade panels and curvilinear metal cladding installations made simple.' },
  { icon: <FiCloudRain />, title: 'Weather Tightness', text: 'Sealing systems that provide excellent thermal and moisture protection.' },
  { icon: <FiStar />, title: 'Luxury Finishes', text: 'Installation of high-mirror, brushed, and custom powder-coated metal surfaces.' },
];

const process = [
  { step: '01', title: 'Scanning & Geometry', desc: 'Detailed 3D site scanning for complex facade structures.' },
  { step: '02', title: 'Anchoring Design', desc: 'Custom sub-frame design to support metal panel weights and wind loads.' },
  { step: '03', title: 'Panel Preparation', desc: 'Pre-fitted and cut-to-size panels dispatched from our Abu Dhabi fabrication plant.' },
  { step: '04', title: 'Façade Erection', desc: 'Final execution and alignment of the cladding system with millimetre precision.' },
];

export default function MetalCladdingInstallationPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span>
              <Link href="/installation">Installation</Link><span>/</span>
              <span>Metal Cladding</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Façade Masters</span>
            </div>
            <h1 className={heroStyles.title}>
              Metal Cladding<br />
              <span className={heroStyles.titleEm}>Installation</span>
            </h1>
            <p className={heroStyles.desc}>
              Protecting and beautifying Dubai iconic skyline with precision-engineered metal facade systems. 
              Our teams handle the region most complex cladding projects with ease.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      {/* Main Section */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div style={{ position: 'relative', height: '480px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <Image 
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1000&q=85" 
                alt="Metal Cladding Dubai" 
                fill 
                style={{ objectFit: 'cover' }} 
                sizes="50vw" 
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(212,168,67,0.1) 0%, transparent 60%)' }} />
            </div>
            <div>
              <div className={heroStyles.sectionLabel}>
                <span className={heroStyles.labelLine} />
                <span className="label">Cladding Solutions</span>
              </div>
              <h2 className={heroStyles.sectionHeading}>Elite <em>Facade Systems</em></h2>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '20px' }}>
                Metal cladding is the preferred choice for commercial buildings that demand longevity and aesthetic distinction. 
                At Bondmetal, we specialize in installing diverse cladding types including Aluminium Composite Panels (ACP), solid aluminium, 
                and high-end stainless steel facade finishes.
              </p>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '32px' }}>
                Our field installation team is fully certified and experienced in working at heights, 
                using specialized rope access and suspended cradles to deliver impeccable results on multi-story towers.
              </p>
              <Link href="/contact" className="btn-primary"><span>Get Cladding Quote</span><span>→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Grid */}
      <section className={heroStyles.whySection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <div className={heroStyles.sectionLabel} style={{ justifyContent: 'center' }}>
              <span className={heroStyles.labelLine} /><span className="label">Performance</span><span className={heroStyles.labelLine} />
            </div>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Technically <em>Superior</em></h2>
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

      {/* Field Operations */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Implementation <em>Strategy</em></h2>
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
            <h2 className={heroStyles.ctaHeading}>Secure your building future</h2>
            <p className={heroStyles.ctaBody}>Talk to our facade installation experts about your building requirements.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary">
                <span>Get a Free Concept</span>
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
