import type { Metadata } from 'next';
import Link from 'next/link';
import heroStyles from '@/styles/pageHero.module.css';
import { FiShield, FiEdit, FiZap, FiCheckCircle, FiLayers, FiCheck, FiArrowRight } from 'react-icons/fi';
import CladdingCard from './CladdingCard';

export const metadata: Metadata = {
  title: 'Cladding Services | SteelCraft Industries',
  description: 'Premium ACP, aluminium, and stainless steel cladding systems for commercial and industrial buildings across the UAE.',
};

const claddingTypes = [
  {
    href: '/acp-cladding',
    title: 'ACP Cladding',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    desc: 'Aluminium Composite Panel cladding for modern, cost-effective façade solutions with exceptional versatility in colour and form.',
  },
  {
    href: '/aluminium-cladding',
    title: 'Aluminium Cladding',
    img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80',
    desc: 'Premium solid aluminium cladding systems offering unmatched durability, lightweight performance, and architectural finesse.',
  },
  {
    href: '/stainless-steel-cladding',
    title: 'Stainless Steel Cladding',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    desc: 'High-grade stainless steel cladding for prestige commercial projects demanding exceptional longevity and contemporary aesthetics.',
  },
];

const benefits = [
  { icon: <FiShield />, title: 'Weather Resistant', text: 'Engineered to withstand harsh UAE climate, UV radiation, and coastal salt exposure.' },
  { icon: <FiEdit />, title: 'Design Flexibility', text: 'Unlimited colour options, custom profiles, and textures to realise any architectural vision.' },
  { icon: <FiZap />, title: 'Rapid Installation', text: 'Factory-fabricated panels ensure fast, precise on-site installation with minimal disruption.' },
  { icon: <FiCheckCircle />, title: 'Low Maintenance', text: 'Powder-coated and anodised finishes require minimal maintenance, reducing lifetime costs.' },
  { icon: <FiLayers />, title: 'Structural Support', text: 'Full sub-frame design and engineering services included with all cladding systems.' },
  { icon: <FiCheck />, title: 'UAE Compliant', text: 'All systems meet UAE Civil Defence fire rating and local municipality building codes.' },
];

export default function CladdingServicesPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span><span>Cladding Services</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">Façade Systems</span>
            </div>
            <h1 className={heroStyles.title}>
              Premium<br />
              <span className={heroStyles.titleEm}>Cladding Services</span>
            </h1>
            <p className={heroStyles.desc}>
              Transforming building façades with precision-engineered cladding systems.
              From ACP to stainless steel — we deliver aesthetics and performance in equal measure.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      {/* Services Grid */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className={heroStyles.sectionLabel} style={{ justifyContent: 'center' }}>
              <span className={heroStyles.labelLine} />
              <span className="label">Our Cladding Range</span>
              <span className={heroStyles.labelLine} />
            </div>
            <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>
              Choose Your <em>Cladding System</em>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {claddingTypes.map(({ href, title, img, desc }) => (
              <CladdingCard key={href} href={href} title={title} img={img} desc={desc} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={heroStyles.whySection}>
        <div className="container">
          <div className={heroStyles.sectionLabel}>
            <span className={heroStyles.labelLine} />
            <span className="label">Why Choose SteelCraft</span>
          </div>
          <h2 className={heroStyles.sectionHeading}>The <em>SteelCraft</em> Advantage</h2>
          <p className={heroStyles.sectionBody}>
            With over 20 years delivering façade systems across the UAE and GCC, our expertise
            ensures every cladding project is delivered on time, on budget, and to the highest standards.
          </p>
          <div className={heroStyles.benefitsGrid}>
            {benefits.map(({ icon, title, text }) => (
              <div key={title} className={heroStyles.benefitCard}>
                <span className={heroStyles.benefitIcon}>{icon}</span>
                <h3 className={heroStyles.benefitTitle}>{title}</h3>
                <p className={heroStyles.benefitText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={heroStyles.ctaSection}>
        <div className="container">
          <div className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Ready to transform your building?</h2>
            <p className={heroStyles.ctaBody}>Get a free consultation and detailed quote from our cladding specialists today.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary">
                <span>Get a Free Quote</span>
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
