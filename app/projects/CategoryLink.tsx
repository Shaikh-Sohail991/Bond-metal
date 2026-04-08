'use client';

interface CategoryLinkProps {
  cat: string;
}

export default function CategoryLink({ cat }: CategoryLinkProps) {
  return (
    <a
      href={`#${cat.toLowerCase()}`}
      style={{
        padding: '8px 20px',
        fontFamily: 'var(--font-condensed)',
        fontSize: '12px',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: 'var(--silver)',
        border: '1px solid rgba(212,168,67,0.2)',
        borderRadius: '4px',
        transition: 'all 0.25s',
        textDecoration: 'none',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.color = 'var(--gold)';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.color = 'var(--silver)';
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(212,168,67,0.2)';
      }}
    >
      {cat}
    </a>
  );
}
