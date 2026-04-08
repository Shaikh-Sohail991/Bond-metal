'use client';

import { useState, FormEvent } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiMessageCircle, FiCheck, FiArrowRight, FiShield } from 'react-icons/fi';
import ScrollReveal from '@/components/ui/ScrollReveal';
import styles from './ContactSection.module.css';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const contactDetails = [
  {
    icon: <FiMapPin size={20} />,
    label: 'Head Office',
    lines: ['SteelCraft Industries LLC', 'Plot 47, Al Quoz Industrial Area 3', 'Dubai, United Arab Emirates'],
    type: 'text',
  },
  {
    icon: <FiPhone size={20} />,
    label: 'Phone Numbers',
    lines: [
      { href: 'tel:+971501234567', text: '+971 50 123 4567' },
      { href: 'tel:+971042345678', text: '+971 04 234 5678' },
    ],
    type: 'phone',
  },
  {
    icon: <FiMail size={20} />,
    label: 'Email',
    lines: [
      { href: 'mailto:info@steelcraft.ae', text: 'info@steelcraft.ae' },
      { href: 'mailto:projects@steelcraft.ae', text: 'projects@steelcraft.ae' },
    ],
    type: 'email',
  },
  {
    icon: <FiClock size={20} />,
    label: 'Working Hours',
    lines: ['Sun – Thu: 8:00 AM – 6:00 PM', 'Saturday: 8:00 AM – 1:00 PM'],
    type: 'text',
  },
];

const services = [
  'Structural Steel Fabrication',
  'Metal Works & Cladding',
  'Industrial Equipment',
  'Pre-Engineered Buildings',
  'Maintenance & Repair',
  'Design & Engineering',
  'Other',
];

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
    setForm({ name: '', email: '', phone: '', service: '', message: '' });
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.bgAccent} aria-hidden="true" />

      <div className="container">
        <div className={styles.grid}>

          {/* Info Column */}
          <ScrollReveal direction="left">
            <div className={styles.infoSide}>
              <div className={styles.sectionLabel}>
                <span className={styles.labelLine} />
                <span className="label">Get In Touch</span>
              </div>

              <h2 className={styles.heading}>
                Let&apos;s Build<br />
                <em className={styles.headingEm}>Something Great</em>
              </h2>

              <p className={styles.body}>
                Whether you have a large-scale structural project or need expert
                consultation, our team is ready to bring your vision to life.
              </p>

              <div className={styles.details}>
                {contactDetails.map(item => (
                  <div key={item.label} className={styles.detailItem}>
                    <span className={styles.detailIcon}>{item.icon}</span>
                    <div className={styles.detailContent}>
                      <span className={styles.detailLabel}>{item.label}</span>
                      {item.type === 'text' && (
                        <span className={styles.detailValue}>
                          {(item.lines as string[]).map((line, i) => (
                            <span key={i}>{line}<br /></span>
                          ))}
                        </span>
                      )}
                      {(item.type === 'phone' || item.type === 'email') &&
                        (item.lines as { href: string; text: string }[]).map(({ href, text }) => (
                          <a key={href} href={href} className={styles.detailLink}>{text}</a>
                        ))
                      }
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waBtn}
              >
                <FiMessageCircle size={20} className={styles.waIcon} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Form Column */}
          <ScrollReveal direction="right">
            <div className={styles.formSide}>
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.formHeader}>
                  <span className={styles.formTitle}>Request a Quote</span>
                  <span className={styles.formSubtitle}>We respond within 24 hours</span>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label htmlFor="name" className={styles.fieldLabel}>
                      Full Name <span className={styles.req}>*</span>
                    </label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="John Smith"
                      className={styles.input}
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email" className={styles.fieldLabel}>
                      Email Address <span className={styles.req}>*</span>
                    </label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="john@company.com"
                      className={styles.input}
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label htmlFor="phone" className={styles.fieldLabel}>Phone Number</label>
                    <input
                      id="phone" name="phone" type="tel"
                      placeholder="+971 50 000 0000"
                      className={styles.input}
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="service" className={styles.fieldLabel}>Service Required</label>
                    <select
                      id="service" name="service"
                      className={`${styles.input} ${styles.select}`}
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">Select a service…</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="message" className={styles.fieldLabel}>
                    Project Details <span className={styles.req}>*</span>
                  </label>
                  <textarea
                    id="message" name="message" required
                    placeholder="Describe your project requirements, scale, timeline..."
                    className={styles.textarea}
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.submitRow}>
                  <p className={styles.privacyNote}>
                    <FiShield size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                    Your data is secure and will never be shared with third parties.
                  </p>
                  <button type="submit" className={styles.submitBtn} disabled={loading}>
                    <span>{loading ? 'Sending…' : 'Send Message'}</span>
                    {!loading && <FiArrowRight size={18} className={styles.submitArrow} />}
                  </button>
                </div>

                {submitted && (
                  <div className={styles.success} role="alert">
                    <FiCheck className={styles.successIcon} size={20} />
                    <span>Thank you! We&apos;ll be in touch within 24 hours.</span>
                  </div>
                )}
              </form>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
