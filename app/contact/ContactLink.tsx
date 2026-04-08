'use client';

interface ContactLinkProps {
  href: string;
  text: string;
}

export default function ContactLink({ href, text }: ContactLinkProps) {
  return (
    <a
      href={href}
      style={{
        display: 'block',
        fontSize: '15px',
        color: 'var(--white)',
        lineHeight: 1.7,
        textDecoration: 'none',
        transition: 'color 0.2s',
      }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--gold)')}
      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--white)')}
    >
      {text}
    </a>
  );
}
