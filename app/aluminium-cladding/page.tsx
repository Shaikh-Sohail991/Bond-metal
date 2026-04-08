import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';
import { FiArrowRight, FiPhone } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Aluminium Cladding | SteelCraft Industries',
  description: 'Premium aluminium cladding systems for commercial buildings. Solid aluminium panels, cassettes, and rainscreen systems across UAE.',
};

const specs = [
  { label: 'Thickness', value: '2mm – 6mm solid' },
  { label: 'Finish Options', value: 'Anodised, PVDF, Mill' },
  { label: 'Max Panel Size', value: '1500 × 6000mm' },
  { label: 'Warranty', value: '15–25 years coating' },
  { label: 'Weight', value: '5.4 – 16.2 kg/m²' },
  { label: 'Fire Rating', value: 'A1 Non-combustible' },
];

const systemTypes = [
  { title: 'Cassette Panels', desc: 'Pre-formed tray cassettes for clean, precision-fitted façades with hidden fixings.' },
  { title: 'Rainscreen Cladding', desc: 'Ventilated façade systems with rear drainage for superior moisture management.' },
  { title: 'Flat Sheet Cladding', desc: 'Simple, elegant flat aluminium sheets for contemporary architectural statements.' },
  { title: 'Perforated Panels', desc: 'Custom perforated designs for decorative screens, sun shading, and feature walls.' },
];

export default function AluminiumCladdingPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span>
              <Link href="/cladding-services">Cladding</Link><span>/</span>
              <span>Aluminium Cladding</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Cladding Systems</span>
            </div>
            <h1 className={heroStyles.title}>
              Aluminium<br />
              <span className={heroStyles.titleEm}>Cladding Systems</span>
            </h1>
            <p className={heroStyles.desc}>
              Premium solid aluminium cladding — combining exceptional durability, lightweight performance,
              and architectural elegance for prestige commercial buildings.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div className="responsive-grid">
            <div className="responsive-image-wrap">
              <Image src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=900&q=85" alt="Aluminium Cladding" fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,8,8,0.4) 0%, transparent 60%)' }} />
            </div>
            <div className="responsive-content-wrap">
              <div className={heroStyles.sectionLabel}>
                <span className={heroStyles.labelLine} />
                <span className="label">Technical Specifications</span>
              </div>
              <h2 className={heroStyles.sectionHeading}>Built for <em>Perfection</em></h2>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '24px' }}>
                Solid aluminium cladding represents the pinnacle of metal façade performance.
                With superior stiffness, genuine non-combustibility, and timeless aesthetics,
                it is the material of choice for landmark and prestige developments.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '32px', textAlign: 'left' }}>
                {specs.map(({ label, value }) => (
                  <div key={label} style={{ padding: '16px 20px', background: 'var(--dark-3)', borderLeft: '3px solid var(--gold)', borderRadius: '0 8px 8px 0' }}>
                    <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontSize: '14px', fontFamily: 'var(--font-condensed)', color: 'var(--white)', letterSpacing: '0.05em' }}>{value}</div>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-primary" style={{ marginTop: '16px' }}>
                <span>Request a Quote</span>
                <FiArrowRight style={{ marginLeft: '8px' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Aluminium <em>System Types</em></h2>
          </div>
          <div className="responsive-column-grid">
            {systemTypes.map(({ title, desc }, i) => (
              <div key={title} style={{ padding: '36px 28px', background: 'var(--dark-3)', border: '1px solid rgba(212,168,67,0.1)', borderTop: '3px solid var(--gold)', borderRadius: '0 0 12px 12px' }}>
                <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '40px', color: 'var(--gold)', opacity: 0.25, marginBottom: '16px', lineHeight: 1 }}>0{i + 1}</div>
                <h3 style={{ fontFamily: 'var(--font-condensed)', fontSize: '16px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '12px' }}>{title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--silver)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={heroStyles.ctaSection}>
        <div className="container">
          <div className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Elevate your façade with aluminium</h2>
            <p className={heroStyles.ctaBody}>Speak to our cladding engineers for expert guidance and a detailed project quote.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary">
                <span>Get a Quote</span>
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
