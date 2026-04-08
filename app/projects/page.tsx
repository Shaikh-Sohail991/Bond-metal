import type { Metadata } from 'next';
import Link from 'next/link';
import heroStyles from '@/styles/pageHero.module.css';
import CategoryLink from './CategoryLink';
import ProjectCard from './ProjectCard';
import GSAPReveal from '@/components/ui/GSAPReveal';

export const metadata: Metadata = {
  title: 'Our Projects | SteelCraft Industries',
  description: 'Explore SteelCraft Industries portfolio of landmark steel fabrication and cladding projects across the UAE and GCC.',
};

const categories = ['All', 'Commercial', 'Industrial', 'Residential', 'Landmark'];

const projects = [
  { id: 'p1', cat: 'commercial', title: 'Dubai Marina Tower', type: 'ACP Cladding + Structural Steel', year: '2024', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=80', location: 'Dubai Marina, UAE', desc: 'Full façade ACP cladding system and structural steel works for a 42-storey luxury residential tower.' },
  { id: 'p2', cat: 'industrial', title: 'JAFZA Warehouse Complex', type: 'Pre-Engineered Building', year: '2024', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80', location: 'JAFZA, Dubai', desc: 'Design and build of 8 pre-engineered steel warehouses totalling 48,000 m² for a logistics company.' },
  { id: 'p3', cat: 'landmark', title: 'Abu Dhabi Cultural Centre', type: 'Stainless Steel Cladding', year: '2023', img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=700&q=80', location: 'Abu Dhabi, UAE', desc: 'Bespoke mirror-polished stainless steel cladding panels forming the signature façade of a cultural landmark.' },
  { id: 'p4', cat: 'industrial', title: 'ADNOC Processing Plant', type: 'Industrial Equipment', year: '2023', img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=700&q=80', location: 'Abu Dhabi, UAE', desc: 'ASME pressure vessels, pipe spools, and structural supports for a major oil & gas processing facility.' },
  { id: 'p5', cat: 'commercial', title: 'Sharjah Business Hub', type: 'Aluminium Cladding', year: '2023', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&q=80', location: 'Sharjah, UAE', desc: 'Extensive aluminium cassette cladding and curtain wall sub-frame installation for a mixed-use development.' },
  { id: 'p6', cat: 'residential', title: 'Palm Jumeirah Villas', type: 'Structural Steel + Cladding', year: '2022', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700&q=80', location: 'Palm Jumeirah, Dubai', desc: 'Custom structural steel canopies and bespoke aluminium cladding for 12 luxury seafront villa units.' },
  { id: 'p7', cat: 'landmark', title: 'RAK Convention Centre', type: 'Structural Steel', year: '2022', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=80&sat=-30', location: 'Ras Al Khaimah, UAE', desc: 'Complex long-span roof trusses and structural steel frame for a 5,000-seat convention and exhibition centre.' },
  { id: 'p8', cat: 'industrial', title: 'Hamriyah Free Zone Factory', type: 'Pre-Engineered Building', year: '2022', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80&sat=-20', location: 'Hamriyah, Sharjah', desc: 'Turnkey 18,000 m² pre-engineered steel factory building with mezzanine floors and overhead crane beams.' },
  { id: 'p9', cat: 'commercial', title: 'Deira City Centre Extension', type: 'ACP Cladding', year: '2021', img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=700&q=80&sat=-10', location: 'Deira, Dubai', desc: 'Extensive ACP rainscreen cladding system for the major retail extension of Deira City Centre mall.' },
];

export default function ProjectsPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <GSAPReveal type="center">
              <nav className={heroStyles.crumb}>
                <Link href="/">Home</Link><span>/</span><span>Our Projects</span>
              </nav>
              <div className={heroStyles.eyebrow}>
                <span className={heroStyles.eyebrowLine} />
                <span className="label">Portfolio</span>
              </div>
              <h1 className={heroStyles.title}>
                Our<br />
                <span className={heroStyles.titleEm}>Projects</span>
              </h1>
              <p className={heroStyles.desc}>
                Over 850 landmark projects delivered across the UAE and GCC — from towering skyscrapers
                to industrial plants, each one a testament to SteelCraft&apos;s precision and expertise.
              </p>
            </GSAPReveal>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: 'var(--dark-2)', borderBottom: '1px solid rgba(212,168,67,0.1)', padding: '28px 0' }}>
        <div className="container">
          <div className="responsive-column-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
            {[
              { num: '850+', label: 'Total Projects' },
              { num: '12', label: 'Countries' },
              { num: '20+', label: 'Years Delivering' },
              { num: '99%', label: 'Client Satisfaction' },
            ].map(({ num, label }, i) => (
              <GSAPReveal key={label} type="card" delay={i * 0.1}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '36px', color: 'var(--gold)', fontWeight: 700 }}>{num}</div>
                <div style={{ fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--silver)', marginTop: '4px' }}>{label}</div>
              </GSAPReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          {/* Category anchors */}
          <GSAPReveal type="center">
            <div style={{ display: 'flex', gap: '12px', marginBottom: '48px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {categories.map(cat => (
                <CategoryLink key={cat} cat={cat} />
              ))}
            </div>
          </GSAPReveal>

          <div className="responsive-column-grid">
            {projects.map(({ id, title, type, year, img, location, desc }, i) => (
              <GSAPReveal key={id} type="card" delay={(i % 3) * 0.1}>
                <ProjectCard id={id} title={title} type={type} year={year} img={img} location={location} desc={desc} />
              </GSAPReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={heroStyles.ctaSection}>
        <div className="container">
          <GSAPReveal type="center" className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Ready to start your project?</h2>
            <p className={heroStyles.ctaBody}>Join 850+ clients who trust SteelCraft for their most important steel projects.</p>
            <div className={heroStyles.ctaActions}>
              <GSAPReveal type="button" delay={0.2}>
                <Link href="/contact" className="btn-primary"><span>Start a Project</span><span>→</span></Link>
              </GSAPReveal>
              <GSAPReveal type="button" delay={0.4}>
                <a href="tel:+971504132803" className="btn-outline"><span>+971 50 413 2803</span></a>
              </GSAPReveal>
            </div>
          </GSAPReveal>
        </div>
      </section>
    </>
  );
}
