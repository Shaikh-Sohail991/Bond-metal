'use client';

import Link from 'next/link';
import Image from 'next/image';

interface CladdingCardProps {
  href: string;
  title: string;
  img: string;
  desc: string;
}

export default function CladdingCard({ href, title, img, desc }: CladdingCardProps) {
  return (
    <Link href={href} style={{ display: 'block', textDecoration: 'none' }}>
      <article
        style={{
          background: 'var(--dark-2)',
          border: '1px solid rgba(212,168,67,0.1)',
          borderRadius: '12px',
          overflow: 'hidden',
          transition: 'transform 0.35s, box-shadow 0.35s',
          cursor: 'pointer',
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
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,7,0.8) 0%, transparent 60%)' }} />
        </div>
        <div style={{ padding: '28px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--white)', marginBottom: '12px' }}>{title}</h3>
          <p style={{ fontSize: '14px', color: 'var(--silver)', lineHeight: 1.7, marginBottom: '20px' }}>{desc}</p>
          <span style={{ color: 'var(--gold)', fontSize: '13px', fontFamily: 'var(--font-condensed)', letterSpacing: '0.15em' }}>
            LEARN MORE →
          </span>
        </div>
      </article>
    </Link>
  );
}
