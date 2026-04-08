'use client';

import Image from 'next/image';
import { FiMapPin } from 'react-icons/fi';

interface ProjectCardProps {
  id: string;
  title: string;
  type: string;
  year: string;
  img: string;
  location: string;
  desc: string;
}

export default function ProjectCard({ id, title, type, year, img, location, desc }: ProjectCardProps) {
  return (
    <article
      key={id}
      style={{
        background: 'var(--dark-2)',
        border: '1px solid rgba(212,168,67,0.08)',
        borderRadius: '12px',
        overflow: 'hidden',
        transition: 'transform 0.35s, box-shadow 0.35s',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = 'translateY(-5px)';
        el.style.boxShadow = '0 20px 50px rgba(0,0,0,0.5)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = '';
        el.style.boxShadow = '';
      }}
    >
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
        <Image src={img} alt={title} fill style={{ objectFit: 'cover', transition: 'transform 0.5s' }} sizes="400px" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,7,0.85) 0%, transparent 60%)' }} />
        <div style={{ position: 'absolute', top: '16px', right: '16px', padding: '4px 12px', background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)', borderRadius: '4px', fontFamily: 'var(--font-condensed)', fontSize: '11px', letterSpacing: '0.1em', color: 'var(--gold)' }}>{year}</div>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>{type}</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--white)', marginBottom: '6px', lineHeight: 1.2 }}>{title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--grey-light)', marginBottom: '12px' }}>
          <FiMapPin style={{ color: 'var(--gold)' }} /><span>{location}</span>
        </div>
        <p style={{ fontSize: '13px', color: 'var(--silver)', lineHeight: 1.6 }}>{desc}</p>
      </div>
    </article>
  );
}
