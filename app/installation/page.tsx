import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';
import { FiHome, FiTool, FiZap, FiShield, FiCheck, FiArrowRight } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Installation & Maintenance | SteelCraft Industries',
  description: 'Professional steel structure installation, on-site maintenance, and emergency repair services across the UAE and GCC.',
};

const services = [
  {
    id: 'installation',
    icon: <FiHome />,
    title: 'Installation Services',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    desc: 'Expert on-site installation of all steel structures, cladding systems, and fabricated components. Our certified erection teams work to the highest safety and quality standards.',
    features: ['Structural steel erection and alignment','Cladding and façade panel installation','Pre-engineered building assembly','Heavy lift and crane operations','Final inspection and sign-off'],
  },
  {
    id: 'maintenance',
    icon: <FiTool />,
    title: 'Maintenance Programs',
    img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80',
    desc: 'Structured preventive maintenance contracts to extend the life of your steel assets, reduce unexpected failures, and maintain structural integrity over time.',
    features: ['Annual structural integrity surveys','Corrosion monitoring and treatment','Coating condition assessment','Planned refurbishment schedules','Detailed maintenance reporting'],
  },
  {
    id: 'emergency',
    icon: <FiZap />,
    title: 'Emergency Repairs',
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    desc: 'Round-the-clock emergency response for structural damage, storm damage, and urgent repair situations. Our rapid-response team is always ready to mobilise.',
    features: ['24/7 emergency hotline','Rapid mobilisation across UAE','Temporary propping and stabilisation','Permanent repair and restoration','Insurance damage assessment reports'],
  },
];

const stats = [
  { num: '24/7', label: 'Emergency Response' },
  { num: '4hr', label: 'Average Response Time' },
  { num: '500+', label: 'Maintenance Contracts' },
  { num: '20+', label: 'Years Experience' },
];

export default function InstallationPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span><span>Installation & Maintenance</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Field Services</span>
            </div>
            <h1 className={heroStyles.title}>
              Installation &<br />
              <span className={heroStyles.titleEm}>Maintenance</span>
            </h1>
            <p className={heroStyles.desc}>
              From first bolt to long-term care — our field services team ensures every structure
              we build or maintain performs flawlessly throughout its lifetime.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      {/* Stats Strip */}
      <div style={{ background: 'var(--gold)', padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', textAlign: 'center' }}>
            {stats.map(({ num, label }) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '36px', color: 'var(--black)', letterSpacing: '0.05em', lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.6)', marginTop: '4px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {services.map(({ id, icon, title, img, desc, features }, i) => (
              <article key={id} id={id} style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px',
                alignItems: 'center',
              }}>
                <div style={{ order: i % 2 === 0 ? 1 : 2, position: 'relative', height: '400px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                  <Image src={img} alt={title} fill style={{ objectFit: 'cover' }} sizes="50vw" />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, rgba(5,5,7,0.7) 100%)' }} />
                  <div style={{ position: 'absolute', top: '24px', left: '24px', width: '52px', height: '52px', background: 'var(--gold)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>{icon}</div>
                </div>
                <div style={{ order: i % 2 === 0 ? 2 : 1 }}>
                  <div className={heroStyles.sectionLabel}>
                    <span className={heroStyles.labelLine} />
                    <span className="label">Service {String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h2 className={heroStyles.sectionHeading}>{title}</h2>
                  <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '24px' }}>{desc}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
                    {features.map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '14px', color: 'var(--silver)' }}>
                        <span style={{ color: 'var(--gold)', flexShrink: 0 }}>✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="btn-primary">
                    <span>Get in Touch</span>
                    <FiArrowRight style={{ marginLeft: '8px' }} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={heroStyles.whySection}>
        <div className="container">
          <div className={heroStyles.sectionLabel}>
            <span className={heroStyles.labelLine} />
            <span className="label">Our Commitment</span>
          </div>
          <h2 className={heroStyles.sectionHeading}>Safety-First, <em>Always</em></h2>
          <p className={heroStyles.sectionBody}>
            Every installation and maintenance operation is planned and executed under our rigorous QHSE framework.
            Our teams hold CITB, IPAF, and PASMA certifications, ensuring compliance with all UAE safety regulations.
          </p>
          <div className={heroStyles.benefitsGrid}>
            {[
              { icon: <FiShield />, title: 'QHSE Certified', text: 'Fully documented health, safety, and quality management systems on every site.' },
              { icon: <FiCheck />, title: 'Method Statements', text: 'Detailed method statements and risk assessments prepared for every operation.' },
              { icon: <FiCheck />, title: 'Quality Inspections', text: 'Staged quality hold points and final inspection sign-off by senior engineers.' },
              { icon: <FiZap />, title: 'Live Reporting', text: 'Real-time progress reporting and photographic documentation provided to clients.' },
            ].map(({ icon, title, text }) => (
              <div key={title} className={heroStyles.benefitCard}>
                <span className={heroStyles.benefitIcon}>{icon}</span>
                <h3 className={heroStyles.benefitTitle}>{title}</h3>
                <p className={heroStyles.benefitText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={heroStyles.ctaSection}>
        <div className="container">
          <div className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Need installation or maintenance support?</h2>
            <p className={heroStyles.ctaBody}>Contact our field services team for a rapid response and competitive quote.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary">
                <span>Contact Us Today</span>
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
