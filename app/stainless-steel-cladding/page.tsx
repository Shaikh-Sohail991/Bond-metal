import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';
import { FiArrowRight, FiStar, FiLayers, FiMaximize, FiDroplet } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Stainless Steel Cladding | SteelCraft Industries',
  description: 'Prestige stainless steel cladding systems for landmark buildings. Mirror, brushed, and patterned finishes. UAE-wide installation.',
};

const finishes = [
  { icon: <FiStar />, code: '#2B', name: 'Mirror Polished', desc: 'High-gloss reflective finish for maximum visual impact.' },
  { icon: <FiLayers />, code: '#4', name: 'Brushed Satin', desc: 'Unidirectional fine brush — the most popular architectural finish.' },
  { icon: <FiMaximize />, code: 'HL', name: 'Hairline', desc: 'Ultra-fine hairline texture for a refined, luxurious appearance.' },
  { icon: <FiDroplet />, code: 'PVD', name: 'PVD Coloured', desc: 'Durable physical vapour deposition colour coatings — gold, bronze, black, and more.' },
];

export default function StainlessSteelCladdingPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span>
              <Link href="/cladding-services">Cladding</Link><span>/</span>
              <span>Stainless Steel Cladding</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Prestige Cladding</span>
            </div>
            <h1 className={heroStyles.title}>
              Stainless Steel<br />
              <span className={heroStyles.titleEm}>Cladding Systems</span>
            </h1>
            <p className={heroStyles.desc}>
              For landmark and prestige projects demanding the highest standards of durability,
              longevity, and contemporary luxury — stainless steel cladding is the definitive choice.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div className="responsive-grid">
            <div className="responsive-image-wrap">
              <Image src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85" alt="Stainless Steel Cladding" fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(212,168,67,0.08) 0%, transparent 60%)' }} />
            </div>
            <div className="responsive-content-wrap">
              <div className={heroStyles.sectionLabel}>
                <span className={heroStyles.labelLine} />
                <span className="label">Premium Grade</span>
              </div>
              <h2 className={heroStyles.sectionHeading}>The <em>Pinnacle</em> of Cladding</h2>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '20px' }}>
                Grade 316L and 304 stainless steel panels offer unrivalled corrosion resistance,
                making them ideal for coastal UAE environments. The inherent strength allows for
                larger panel sizes and bolder architectural statements.
              </p>
              <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '32px' }}>
                Our master craftsmen deliver immaculate surface finishes — from mirror-polished
                to hairline-brushed — with precision welding and forming to achieve any architectural form.
              </p>
              <Link href="/contact" className="btn-primary" style={{ marginTop: '16px' }}>
                <span>Discuss Your Project</span>
                <FiArrowRight style={{ marginLeft: '8px' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Available <em>Finishes</em></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {finishes.map(({ icon, code, name, desc }) => (
              <div key={code} style={{ padding: '32px 24px', background: 'var(--dark-3)', border: '1px solid rgba(212,168,67,0.1)', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(212,168,67,0.1)', border: '1px solid rgba(212,168,67,0.3)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '24px' }}>
                  {icon}
                </div>
                <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '20px', color: 'var(--gold)', marginBottom: '8px' }}>{code}</div>
                <h3 style={{ fontSize: '15px', color: 'var(--white)', marginBottom: '10px', fontFamily: 'var(--font-condensed)', letterSpacing: '0.08em' }}>{name}</h3>
                <p style={{ fontSize: '13px', color: 'var(--silver)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={heroStyles.ctaSection}>
        <div className="container">
          <div className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Create something extraordinary</h2>
            <p className={heroStyles.ctaBody}>Let our specialists help you design a stainless steel cladding system that defines your building.</p>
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
