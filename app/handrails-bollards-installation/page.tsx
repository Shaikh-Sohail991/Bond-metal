import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';

export const metadata: Metadata = {
  title: 'Handrails & Bollards Installation | Bondmetal UAE',
  description: 'Specialized installation of stainless steel handrails, architectural balustrades, and security bollards. Precise and safety-compliant field services.',
};

const features = [
  { icon: '🪵', title: 'Stainless Steel Wood Finish', text: 'Installation of high-mirror stainless steel handrails with premium wooden accents for a luxury feel.' },
  { icon: '🛡️', title: 'Security Bollards', text: 'Heavy-duty fixed and removable security bollards installed for perimeter protection.' },
  { icon: '📐', title: 'Curved Balustrades', text: 'Expert installation of glass and metal curved balustrades for sculptural staircases.' },
  { icon: '🔧', title: 'Secure Anchoring', text: 'Precision chemical anchoring into concrete and steel to ensure zero-vibration stability.' },
  { icon: '🏗️', title: 'Industrial Handrails', text: 'Safety-compliant catwalk and industrial handrails for warehouses and infrastructure projects.' },
  { icon: '✨', title: 'Architectural Finish', text: 'Seamlessly polished joins and invisible fixings for a clean, professional aesthetic.' },
];

const process = [
  { step: '01', title: 'Site Mapping', desc: 'Detailed laser measurement of stairs, walkways, and perimeter lines.' },
  { step: '02', title: 'Foundation Check', desc: 'Assessment of structural integrity for mounting and core-drilling for bollards.' },
  { step: '03', title: 'Sectional Fitting', desc: 'On-site TIG welding and assembly to ensure perfectly seamless handrail runs.' },
  { step: '04', title: 'Safety Certification', desc: 'Load testing and final quality sign-off to ensure compliance with UAE safety codes.' },
];

export default function HandrailsBollardsInstallationPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span>
              <Link href="/installation">Installation</Link><span>/</span>
              <span>Handrails & Bollards</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Perimeter Safety</span>
            </div>
            <h1 className={heroStyles.title}>
              Handrails &<br />
              <span className={heroStyles.titleEm}>Bollards</span>
            </h1>
            <p className={heroStyles.desc}>
              Combining luxury aesthetics with mission-critical safety. 
              Our installation teams ensure your handrails and bollards look stunning and perform reliably.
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
                src="https://images.unsplash.com/photo-1510521212584-6353a479ff73?w=1000&q=80" 
                alt="Stainless Steel Handrail Installation" 
                fill 
                style={{ objectFit: 'cover' }} 
                sizes="50vw" 
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(212,168,67,0.1) 0%, transparent 60%)' }} />
            </div>
            <div>
              <div className={heroStyles.sectionLabel}>
                <span className={heroStyles.labelLine} />
                <span className="label">Safety & Shielding</span>
              </div>
              <h2 className={heroStyles.sectionHeading}>Guard <em>& Security</em></h2>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '20px' }}>
                Handrails and bollards are essential safety components that must integrate harmoniously with their environment. 
                Our field installation teams are experts in fitting high-specification architectural balustrades and perimeter security systems.
              </p>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '32px' }}>
                We provide a wide range of mounting options, from decorative concealed fixings in high-end lobbies to heavy-duty core-drilled systems for high-traffic public areas. 
                Every installation is designed to exceed load requirements while maintaining an ultra-premium finish.
              </p>
              <Link href="/contact" className="btn-primary"><span>Get Installation Quote</span><span>→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className={heroStyles.whySection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <div className={heroStyles.sectionLabel} style={{ justifyContent: 'center' }}>
              <span className={heroStyles.labelLine} /><span className="label">Capabilities</span><span className={heroStyles.labelLine} />
            </div>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Field <em>Performance</em></h2>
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
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Precision <em>Field Work</em></h2>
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

      {/* CTA */}
      <section className={heroStyles.ctaSection}>
        <div className="container">
          <div className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Secure your project with experts</h2>
            <p className={heroStyles.ctaBody}>Contact us today for safe, reliable, and aesthetically superior handrail and bollard installations.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary"><span>Get a Site Assessment</span><span>→</span></Link>
              <a href="tel:+971504132803" className="btn-outline"><span>+971 50 413 2803</span></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
