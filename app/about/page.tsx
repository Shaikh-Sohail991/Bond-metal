import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import heroStyles from '@/styles/pageHero.module.css';
import { FiTarget, FiUsers, FiZap, FiShield, FiArrowRight } from 'react-icons/fi';
import GSAPReveal from '@/components/ui/GSAPReveal';

export const metadata: Metadata = {
  title: 'About Us | Bond Metal Fabrication LLC',
  description: 'Learn about Bond Metal L.L.C — one of the leading specialized Façade Cladding companies in UAE. Our story, values, team, and certifications.',
};
 
 const milestones = [
   { year: '2008', title: 'Founded in Abu Dhabi', desc: 'Bond Metal L.L.C established in the Musaffah Industrial area (Sector 37).' },
   { year: '2012', title: 'Expanded Operations', desc: 'Became a trusted name in the Façade Cladding industry and Architectural Metal Works.' },
   { year: '2015', title: 'Mass Production', desc: 'Scaled operations to handle mass production for modern Aluminium and Glass Industries.' },
   { year: '2018', title: 'Major Projects', desc: 'Successfully executed landmark projects across the UAE including major cladding works.' },
   { year: '2023', title: 'Industry Leaders', desc: 'Recognized as #1 Trusted Experts in Stainless Steel Cladding in Abu Dhabi.' },
 ];
 
 const values = [
   { icon: <FiTarget />, title: 'Precision', desc: 'Every component fabricated to the tightest tolerances. We never compromise on accuracy.' },
   { icon: <FiUsers />, title: 'Integrity', desc: 'Transparent pricing, honest timelines, and open communication with every client.' },
   { icon: <FiZap />, title: 'Innovation', desc: 'Continuously investing in the latest technology and techniques to deliver better results.' },
   { icon: <FiShield />, title: 'Safety', desc: 'Zero-incident target on every site. Safety is never traded for schedule or cost.' },
 ];

export default function AboutPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <GSAPReveal type="center">
              <nav className={heroStyles.crumb}>
                <Link href="/">Home</Link><span>/</span><span>About Us</span>
              </nav>
              <div className={heroStyles.eyebrow}>
                <span className={heroStyles.eyebrowLine} />
                <span className="label">Our Story</span>
              </div>
              <h1 className={heroStyles.title}>
                Specialized in<br />
                <span className={heroStyles.titleEm}>Façade Cladding</span>
              </h1>
              <p className={heroStyles.desc}>
                For over 15 years, Bond Metal Fabrication LLC has been providing cutting-edge
                solutions for modern architectural needs across the UAE.
              </p>
            </GSAPReveal>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      {/* Story Section */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div className="responsive-grid">
            <GSAPReveal type="image" className="responsive-image-wrap">
              <Image src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85" alt="SteelCraft Facility" fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(212,168,67,0.1) 0%, transparent 60%)' }} />
              {/* Floating stat */}
              <div style={{ position: 'absolute', bottom: '28px', left: '28px', background: 'rgba(5,5,7,0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(212,168,67,0.3)', padding: '20px 28px', borderRadius: '8px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '42px', color: 'var(--gold)', fontWeight: 700, lineHeight: 1 }}>850+</div>
                <div style={{ fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--silver)', marginTop: '4px' }}>Projects Delivered</div>
              </div>
            </GSAPReveal>
            <div className="responsive-content-wrap">
              <GSAPReveal type="right">
                <div className={heroStyles.sectionLabel}>
                  <span className={heroStyles.labelLine} />
                  <span className="label">Who We Are</span>
                </div>
                <h2 className={heroStyles.sectionHeading}>15+ Years of <em>Metal Excellence</em></h2>
                <p style={{ color: 'var(--silver)', lineHeight: 1.85, marginBottom: '20px' }}>
                  Established in 2008 in the Musaffah Industrial area (Sector 37), Abu Dhabi, UAE, Bond Metal L.L.C has grown into a trusted name in the Façade Cladding industry. We are proud to be one of the leading specialized Façade Cladding companies in UAE, offering cutting-edge solutions for modern architectural needs.
                </p>
                <p style={{ color: 'var(--silver)', lineHeight: 1.85, marginBottom: '20px' }}>
                  With state-of-the-art infrastructure tailored for Modern Aluminium and Glass Industries, we stand out for our expertise and commitment to delivering high-quality projects. Our ACP cladding and Glass Façade projects are prime examples of our proficiency, showcasing the exceptional capability and dedication we bring to each project.
                </p>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'inherit' }}>
                  <span style={{ padding: '8px 20px', border: '1px solid rgba(212,168,67,0.3)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', borderRadius: '4px' }}>ISO 9001:2015</span>
                  <span style={{ padding: '8px 20px', border: '1px solid rgba(212,168,67,0.3)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', borderRadius: '4px' }}>CICPA Member</span>
                  <span style={{ padding: '8px 20px', border: '1px solid rgba(212,168,67,0.3)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', borderRadius: '4px' }}>Est. 2004</span>
                </div>
              </GSAPReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={heroStyles.whySection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <GSAPReveal type="center">
              <div className={heroStyles.sectionLabel} style={{ justifyContent: 'center' }}>
                <span className={heroStyles.labelLine} /><span className="label">Our Values</span><span className={heroStyles.labelLine} />
              </div>
              <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>What <em>Drives Us</em></h2>
            </GSAPReveal>
          </div>
          <div className={heroStyles.benefitsGrid}>
            {values.map(({ icon, title, desc }, i) => (
              <GSAPReveal key={title} type="card" delay={i * 0.1} className={heroStyles.benefitCard}>
                <span className={heroStyles.benefitIcon}>{icon}</span>
                <h3 className={heroStyles.benefitTitle}>{title}</h3>
                <p className={heroStyles.benefitText}>{desc}</p>
              </GSAPReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--black)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <GSAPReveal type="center">
              <h2 className={heroStyles.sectionHeading} style={{ textAlign: 'center' }}>Our <em>Journey</em></h2>
            </GSAPReveal>
          </div>
          <div className="responsive-timeline">
            {milestones.map(({ year, title, desc }, i) => (
              <GSAPReveal key={year} type="card" delay={i * 0.1} className="timeline-item">
                <div className="timeline-year">{year}</div>
                <div className="timeline-content">
                  <h3 className="timeline-title">{title}</h3>
                  <p className="timeline-desc">{desc}</p>
                </div>
              </GSAPReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={heroStyles.ctaSection}>
        <div className="container">
          <GSAPReveal type="center" className={heroStyles.ctaInner}>
            <h2 className={heroStyles.ctaHeading}>Let&apos;s build something great together</h2>
            <p className={heroStyles.ctaBody}>Contact our team today to discuss your next project.</p>
            <div className={heroStyles.ctaActions}>
              <GSAPReveal type="button" delay={0.2}>
                <Link href="/contact" className="btn-primary">
                  <span>Get in Touch</span>
                  <FiArrowRight style={{ marginLeft: '8px' }} />
                </Link>
              </GSAPReveal>
              <GSAPReveal type="button" delay={0.4}>
                <Link href="/projects" className="btn-outline"><span>View Our Work</span></Link>
              </GSAPReveal>
            </div>
          </GSAPReveal>
        </div>
      </section>
    </>
  );
}
