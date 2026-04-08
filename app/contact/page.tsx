'use client';

import Link from 'next/link';
import GSAPReveal from '@/components/ui/GSAPReveal';
import heroStyles from '@/styles/pageHero.module.css';
import ContactForm from './ContactForm';
import ContactLink from './ContactLink';
import { FiMapPin, FiPhone, FiMail, FiClock, FiAlertTriangle } from 'react-icons/fi';

const contactDetails = [
  {
    icon: <FiMapPin />,
    title: 'Head Office',
    lines: [
      'Plot No 47, Musaffah Industrial Area',
      'Sector No 37, Abu Dhabi, UAE',
    ],
    link: 'https://maps.google.com/?q=Sector+37+Musaffah+Industrial+Area+Abu+Dhabi',
  },
  {
    icon: <FiPhone />,
    title: 'Phone & WhatsApp',
    lines: [
      '+971 2 550 4911 (Office)',
      '+971 50 413 2803 (Sales)',
    ],
    link: 'tel:+971504132803',
  },
  {
    icon: <FiMail />,
    title: 'Email Address',
    lines: [
      'info@bondmetal.ae',
      'sales@bondmetal.ae',
    ],
    link: 'mailto:info@bondmetal.ae',
  },
  {
    icon: <FiClock />,
    title: 'Working Hours',
    lines: [
      'Monday – Saturday: 08:00 – 18:00',
      'Sunday: Closed',
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <div className={heroStyles.pageHero}>
        <div className="container">
          <div className={heroStyles.inner}>
            <GSAPReveal type="center">
              <nav className={heroStyles.crumb}>
                <Link href="/">Home</Link><span>/</span><span>Contact</span>
              </nav>
              <div className={heroStyles.eyebrow}>
                <span className={heroStyles.eyebrowLine} />
                <span className="label">Get in Touch</span>
              </div>
              <h1 className={heroStyles.title}>
                Contact<br />
                <span className={heroStyles.titleEm}>Our Team</span>
              </h1>
              <p className={heroStyles.desc}>
                Ready to start your project? Our engineering team is available to discuss
                your requirements and provide a detailed, no-obligation quotation.
              </p>
            </GSAPReveal>
          </div>
          <div className={heroStyles.heroRule} />
        </div>
      </div>

      <section style={{ padding: 'var(--section-pad) 0', background: 'var(--dark)' }}>
        <div className="container">
          <div className="responsive-grid" style={{ alignItems: 'flex-start' }}>

            {/* Contact Info - Slides from LEFT */}
            <div className="responsive-column-wrap">
              <GSAPReveal type="left">
                <div className={heroStyles.sectionLabel}>
                  <span className={heroStyles.labelLine} />
                  <span className="label">Contact Information</span>
                </div>
                <h2 className={heroStyles.sectionHeading} style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
                  We&apos;re <em>Here to Help</em>
                </h2>
                <p style={{ color: 'var(--silver)', lineHeight: 1.8, marginBottom: '40px' }}>
                  Whether you need a quick quote, technical advice, or a full project consultation —
                  our team responds within 24 hours on working days.
                </p>
              </GSAPReveal>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {contactDetails.map(({ icon, title, lines, link }, i) => (
                  <GSAPReveal key={title} type="card" delay={0.1 * i}>
                    <div style={{ display: 'flex', gap: '20px', padding: '24px', background: 'var(--dark-2)', border: '1px solid rgba(212,168,67,0.1)', borderLeft: '3px solid var(--gold)', borderRadius: '0 10px 10px 0', height: '100%' }}>
                      <span style={{ fontSize: '24px', color: 'var(--gold)', flexShrink: 0, lineHeight: 1, marginTop: '2px' }}>{icon}</span>
                      <div>
                        <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '12px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>{title}</div>
                        {lines.map((line, j) => (
                          link && j === 0 ? (
                            <ContactLink key={line} href={link} text={line} />
                          ) : (
                            <div key={line} style={{ fontSize: '15px', color: 'var(--silver)', lineHeight: 1.7 }}>{line}</div>
                          )
                        ))}
                      </div>
                    </div>
                  </GSAPReveal>
                ))}
              </div>

              {/* Emergency Banner */}
              <GSAPReveal type="card" delay={0.5}>
                <div style={{ marginTop: '28px', padding: '20px 24px', background: 'rgba(212,168,67,0.08)', border: '1px solid rgba(212,168,67,0.3)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <FiAlertTriangle style={{ fontSize: '28px', color: 'var(--gold)' }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '13px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px' }}>24/7 Emergency Line</div>
                    <a href="tel:+971504132803" style={{ fontSize: '18px', fontFamily: 'var(--font-condensed)', color: 'var(--white)', letterSpacing: '0.06em', textDecoration: 'none' }}>+971 50 413 2803</a>
                  </div>
                </div>
              </GSAPReveal>
            </div>

            {/* Contact Form - Slides from RIGHT */}
            <GSAPReveal type="right" className="responsive-column-wrap">
              <ContactForm />
            </GSAPReveal>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <GSAPReveal type="center">
        <div style={{ height: '300px', background: 'var(--dark-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: '1px solid rgba(212,168,67,0.1)' }}>
          <div style={{ textAlign: 'center' }}>
            <FiMapPin style={{ fontSize: '40px', color: 'var(--gold)', marginBottom: '12px' }} />
            <div style={{ fontFamily: 'var(--font-condensed)', fontSize: '14px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>Find Us</div>
            <div style={{ color: 'var(--silver)', fontSize: '14px' }}>Plot 47, Al Quoz Industrial Area 3, Dubai, UAE</div>
            <GSAPReveal type="button" delay={0.2}>
              <a href="https://maps.google.com/?q=Al+Quoz+Industrial+Area+3+Dubai" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginTop: '16px', padding: '10px 24px', border: '1px solid rgba(212,168,67,0.3)', color: 'var(--gold)', fontFamily: 'var(--font-condensed)', fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase', borderRadius: '4px', textDecoration: 'none' }}>
                Open in Google Maps →
              </a>
            </GSAPReveal>
          </div>
        </div>
      </GSAPReveal>
    </>
  );
}
