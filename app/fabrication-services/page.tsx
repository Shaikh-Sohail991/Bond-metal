import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Fabrication Services | SteelCraft Industries',
  description: 'Comprehensive steel fabrication services: structural fabrication, industrial equipment, pre-engineered buildings, and metal works across UAE.',
};

const services = [
  {
    id: 'structural',
    title: 'Structural Steel Fabrication',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    summary: 'Heavy-duty structural steel components engineered to exact specifications for any scale.',
    features: ['Beams, columns, trusses, and complex assemblies','CNC plasma and laser cutting technology','Robotic and manual MIG/TIG welding','Full third-party inspection and NDT testing','Surface preparation and industrial coating'],
  },
  {
    id: 'industrial',
    title: 'Industrial Equipment',
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    summary: 'Custom process equipment, pressure vessels, and plant fabrications for heavy industry.',
    features: ['ASME-coded pressure vessels and heat exchangers','API storage tanks and bullet tanks','Pipe spools and process skids','Modular plant packages','Flare stacks and structural supports'],
  },
  {
    id: 'peb',
    title: 'Pre-Engineered Buildings',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    summary: 'Fast-track turnkey steel buildings for warehouses, factories, and industrial facilities.',
    features: ['Clear-span and multi-span configurations','Integrated mezzanine floors and crane beams','Insulated roof and wall panel systems','UAE Civil Defence compliant fire rating','Erection and installation management'],
  },
  {
    id: 'metalworks',
    title: 'Metal Works & Cladding',
    img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80',
    summary: 'Precision sheet metal fabrication, architectural cladding, and bespoke finishes.',
    features: ['Aluminium composite and steel cladding systems','Curtain wall sub-frames and anchorages','Rainscreen façade solutions','Louvre, canopy, and shading systems','Custom stainless steel and aluminium works'],
  },
];

export default function FabricationServicesPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <nav className={heroStyles.crumb}>
              <Link href="/">Home</Link><span>/</span><span>Fabrication Services</span>
            </nav>
            <div className={heroStyles.eyebrow}>
              <span className={heroStyles.eyebrowLine} />
              <span className="label">What We Build</span>
            </div>
            <h1 className={heroStyles.title}>
              Fabrication<br />
              <span className={heroStyles.titleEm}>Services</span>
            </h1>
            <p className={heroStyles.desc}>
              From structural steel to precision metalworks — our fully integrated fabrication
              capabilities deliver exceptional quality at every scale across the UAE and GCC.
            </p>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {services.map(({ id, title, img, summary, features }, i) => (
              <article key={id} id={id} className="responsive-grid">
                <div className="responsive-image-wrap">
                  <Image src={img} alt={title} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, rgba(5,5,7,0.6) 100%)' }} />
                  <span style={{ position: 'absolute', bottom: '20px', right: '20px', fontFamily: 'var(--font-condensed)', fontSize: '60px', color: 'rgba(212,168,67,0.2)', lineHeight: 1 }}>0{i + 1}</span>
                </div>
                <div className="responsive-content-wrap">
                  <div className={heroStyles.sectionLabel}>
                    <span className={heroStyles.labelLine} />
                    <span className="label">Service {String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h2 className={heroStyles.sectionHeading}>{title}</h2>
                  <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '24px' }}>{summary}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px', textAlign: 'left' }}>
                    {features.map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '14px', color: 'var(--silver)' }}>
                        <FiCheck style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="btn-primary" style={{ marginTop: '16px' }}>
                    <span>Request a Quote</span>
                    <FiArrowRight style={{ marginLeft: '8px' }} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={heroStyles.ctaSection}>
        <div className="container">
          <div className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Need a custom fabrication solution?</h2>
            <p className={heroStyles.ctaBody}>Our engineers work with you from concept to completion on any scale of project.</p>
            <div className={heroStyles.ctaActions}>
              <Link href="/contact" className="btn-primary">
                <span>Talk to an Engineer</span>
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
