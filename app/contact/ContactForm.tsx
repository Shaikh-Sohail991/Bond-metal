'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '', service: '', message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 18px',
    background: 'var(--dark-3)',
    border: '1px solid rgba(212,168,67,0.15)',
    borderRadius: '6px',
    color: 'var(--white)',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.25s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: 'var(--font-condensed)',
    fontSize: '11px',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: 'var(--gold)',
    marginBottom: '8px',
  };

  if (submitted) {
    return (
      <div style={{ padding: '60px 40px', background: 'var(--dark-2)', border: '1px solid rgba(212,168,67,0.2)', borderRadius: '12px', textAlign: 'center' }}>
        <div style={{ fontSize: '52px', marginBottom: '20px' }}>✅</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: 'var(--white)', marginBottom: '12px' }}>Message Sent!</h3>
        <p style={{ color: 'var(--silver)', lineHeight: 1.7 }}>
          Thank you for contacting SteelCraft Industries. Our team will respond within 24 hours on working days.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px', background: 'var(--dark-2)', border: '1px solid rgba(212,168,67,0.12)', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', color: 'var(--white)', marginBottom: '8px' }}>Send Us a Message</h2>
      <p style={{ fontSize: '14px', color: 'var(--silver)', marginBottom: '32px' }}>Fill in the form and we&apos;ll get back to you within 24 hours.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={labelStyle}>Full Name *</label>
            <input
              name="name" type="text" placeholder="John Smith" required
              value={form.name} onChange={handleChange}
              style={inputStyle}
              onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(212,168,67,0.5)'}
              onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(212,168,67,0.15)'}
            />
          </div>
          <div>
            <label style={labelStyle}>Company</label>
            <input
              name="company" type="text" placeholder="Company Name"
              value={form.company} onChange={handleChange}
              style={inputStyle}
              onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(212,168,67,0.5)'}
              onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(212,168,67,0.15)'}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={labelStyle}>Email Address *</label>
            <input
              name="email" type="email" placeholder="john@company.com" required
              value={form.email} onChange={handleChange}
              style={inputStyle}
              onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(212,168,67,0.5)'}
              onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(212,168,67,0.15)'}
            />
          </div>
          <div>
            <label style={labelStyle}>Phone Number</label>
            <input
              name="phone" type="tel" placeholder="+971 50 000 0000"
              value={form.phone} onChange={handleChange}
              style={inputStyle}
              onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(212,168,67,0.5)'}
              onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(212,168,67,0.15)'}
            />
          </div>
        </div>

        <div>
          <label style={labelStyle}>Service Required</label>
          <select
            name="service"
            value={form.service} onChange={handleChange}
            style={{ ...inputStyle, cursor: 'pointer' }}
          >
            <option value="">Select a service...</option>
            <option>ACP Cladding</option>
            <option>Aluminium Cladding</option>
            <option>Stainless Steel Cladding</option>
            <option>Structural Steel Fabrication</option>
            <option>Industrial Equipment</option>
            <option>Pre-Engineered Building</option>
            <option>Installation & Maintenance</option>
            <option>Other / Multiple Services</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Project Details *</label>
          <textarea
            name="message" placeholder="Please describe your project requirements, timeline, and any specific details..." required
            rows={5} value={form.message} onChange={handleChange}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
            onFocus={e => (e.currentTarget as HTMLTextAreaElement).style.borderColor = 'rgba(212,168,67,0.5)'}
            onBlur={e => (e.currentTarget as HTMLTextAreaElement).style.borderColor = 'rgba(212,168,67,0.15)'}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center', fontSize: '14px', padding: '16px' }}
        >
          <span>Send Message</span>
          <span>→</span>
        </button>

        <p style={{ fontSize: '12px', color: 'var(--grey-light)', textAlign: 'center' }}>
          By submitting this form you agree to our privacy policy. We never share your details.
        </p>
      </div>
    </div>
  );
}
