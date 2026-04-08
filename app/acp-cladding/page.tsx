import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { FiShield, FiEdit, FiLayers, FiTool, FiSun, FiDollarSign, FiArrowRight } from 'react-icons/fi';
import heroStyles from '@/styles/pageHero.module.css';

export const metadata: Metadata = {
  title: 'ACP Cladding | SteelCraft Industries',
  description: 'Expert ACP (Aluminium Composite Panel) cladding installation and fabrication services across UAE. Fire-rated, weather-resistant façade systems.',
};

const features = [
  { icon: <FiShield />, title: 'Fire-Rated Panels', text: 'A2 and B1 fire-rated ACP panels compliant with UAE Civil Defence regulations.' },
  { icon: <FiEdit />, title: 'Unlimited Colours', text: 'Over 200 standard PVDF and PE coating colours, plus custom RAL colour matching.' },
  { icon: <FiLayers />, title: 'Lightweight', text: 'Significantly lighter than solid metal panels, reducing structural load and installation time.' },
  { icon: <FiTool />, title: 'Custom Fabrication', text: 'In-house CNC routing, cutting, and folding for complex shapes and patterns.' },
  { icon: <FiSun />, title: 'UV Resistant', text: 'PVDF coatings retain colour and gloss for 20+ years in harsh UAE conditions.' },
  { icon: <FiDollarSign />, title: 'Cost Effective', text: 'Excellent value without compromising on aesthetics or performance.' },
];

const process = [
  { step: '01', title: 'Site Survey', desc: 'Detailed measurements and structural assessment.' },
  { step: '02', title: 'Design & Engineering', desc: 'Sub-frame design, shop drawings, and panel layout.' },
  { step: '03', title: 'Fabrication', desc: 'CNC cutting, routing, and panel preparation in-house.' },
  { step: '04', title: 'Installation', desc: 'Expert on-site fixing with quality inspections at every stage.' },
];

export default function ACPCladdingPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span>
              <Link href="/cladding-services">Cladding</Link><span>/</span>
              <span>ACP Cladding</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Cladding Systems</span>
            </div>
            <h1 className={heroStyles.title}>
              ACP<br />
              <span className={heroStyles.titleEm}>Cladding Systems</span>
            </h1>
            <p className={heroStyles.desc}>
              Aluminium Composite Panel cladding — the modern standard for commercial building façades.
              Versatile, durable, and stunning in any architectural application.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      {/* Image + Intro */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div className="responsive-grid">
            <div className="responsive-image-wrap">
              <Image src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=85" alt="ACP Cladding" fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(212,168,67,0.1) 0%, transparent 60%)' }} />
            </div>
            <div className="responsive-content-wrap">
              <div className={heroStyles.sectionLabel}>
                <span className={heroStyles.labelLine} />
                <span className="label">What is ACP?</span>
              </div>
              <h2 className={heroStyles.sectionHeading}>The Modern <em>Façade Choice</em></h2>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '20px' }}>
                Aluminium Composite Panels consist of two thin aluminium sheets bonded to a polyethylene or fire-resistant mineral core.
                This construction delivers exceptional rigidity with minimal weight — the ideal solution for modern architectural cladding.
              </p>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '32px' }}>
                SteelCraft Industries has installed ACP systems on hundreds of commercial, retail, and institutional buildings across the UAE,
                delivering consistently superior results through our in-house design, fabrication, and installation teams.
              </p>
              <Link href="/contact" className="btn-primary" style={{ marginTop: '16px' }}>
                <span>Request a Quote</span>
                <FiArrowRight style={{ marginLeft: '8px' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={heroStyles.whySection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <div className={heroStyles.sectionLabel} style={{ justifyContent: 'center' }}>
              <span className={heroStyles.labelLine} /><span className="label">Key Features</span><span className={heroStyles.labelLine} />
            </div>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Why Choose <em>ACP Cladding?</em></h2>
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

      {/* Process */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Our <em>Process</em></h2>
          </div>
          <div className="responsive-process-grid">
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
            <h2 className={heroStyles.ctaHeading}>Start your ACP cladding project</h2>
            <p className={heroStyles.ctaBody}>Contact our specialists for a site visit and no-obligation quotation.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary">
                <span>Get a Quote</span>
                <FiArrowRight style={{ marginLeft: '8px' }} />
              </Link>
              <a href="tel:+971504132803" className="btn-outline"><span>+971 50 413 2803</span></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
