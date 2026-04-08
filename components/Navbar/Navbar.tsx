'use client';

import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Topbar from './Topbar';
import styles from './Navbar.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const claddingDropdown = [
  { href: '/acp-cladding', label: 'ACP Cladding' },
  { href: '/aluminium-cladding', label: 'Aluminium Cladding' },
  { href: '/stainless-steel-cladding', label: 'Stainless Steel Cladding' },
];

const fabricationDropdown = [
  {
    title: 'Metal Fabrication',
    items: [
      { href: '/services/sheet-bending', label: 'Sheet Bending in U.A.E' },
      { href: '/services/sheet-rolling', label: 'Sheet Rolling' },
      { href: '/services/brackets-fabrication', label: 'Brackets Fabrication' },
      { href: '/services/stainless-steel-fabrication', label: 'Stainless Steel fabrication' },
      { href: '/services/glass-fabrication', label: 'Glass Fabrication' },
      { href: '/services/aluminium-fabrication', label: 'Aluminium Fabrication Works' },
      { href: '/services/bollard-design', label: 'Bollard Design' },
    ]
  },
  {
    title: 'Installation & Canopy',
    items: [
      { href: '/services/handrails-bollards-installation', label: 'Fabrication and Installation of Handrails and Bollards. Dubai and Abu Dhabi.' },
      { href: '/services/canopy-fabrication', label: 'Canopy Fabrication' },
    ]
  },
  {
    title: 'Specialized Works',
    items: [
      { href: '/services/car-park-shade', label: 'Fabrication and Installation of Car Park Shade and Tensile Shade Structure – Dubai and Abu Dhabi' },
      { href: '/services/pergola-making', label: 'Pergola Making' },
      { href: '/services/handrail-fabrication', label: 'Handrail Fabrication' },
    ]
  }
];

const projectsDropdown = [
  { href: '/projects#aluminium-glass', label: 'Aluminium & Glass Works' },
  { href: '/projects#acp-works', label: 'ACP Cladding Works' },
];

const installDropdown = [
  { href: '/glass-installation', label: 'Glass Installation' },
  { href: '/aluminum-installation', label: 'Aluminium Installation' },
  { href: '/metal-cladding-installation', label: 'Metal Cladding Installation' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const nav = navRef.current;
    if (!header || !nav) return;

    // GSAP ScrollTrigger for Navbar shrink & blur
    const tl = gsap.timeline({
      scrollTrigger: {
        start: 'top -50',
        end: 'top -100',
        scrub: 0.5,
      }
    });

    tl.to(header, {
      y: -40, // Shrink topbar area
      duration: 0.5,
    }, 0);

    tl.to(nav, {
      height: 80, // Shrink nav height
      backgroundColor: 'rgba(8, 8, 8, 0.95)',
      backdropFilter: 'blur(20px)',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
      duration: 0.5,
    }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
    setActiveAccordion(null);
  }, [pathname]);

  const handleMouseEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const toggleAccordion = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    setActiveAccordion(prev => prev === key ? null : key);
  };

  const topMenuItems = [
    { key: 'cladding', label: 'Cladding', href: '/cladding-services', items: claddingDropdown },
    { key: 'fabrication', label: 'Fabrication Services', href: '/fabrication-services', items: fabricationDropdown },
    { key: 'projects', label: 'Our Projects', href: '/projects', items: projectsDropdown },
    { key: 'install', label: 'Installation & Maintenance', href: '/installation', items: installDropdown },
  ];

  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (menuOpen) {
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.4, display: 'block' });
      gsap.to(drawerRef.current, { x: 0, duration: 0.6, ease: 'power3.out' });
    } else {
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.4, display: 'none' });
      gsap.to(drawerRef.current, { x: '100%', duration: 0.6, ease: 'power3.in' });
    }
  }, [menuOpen]);

  return (
    <>
      <header ref={headerRef} className={styles.header}>
        <Topbar />

        <nav ref={navRef} className={styles.nav} aria-label="Main navigation">
          <div className={`container ${styles.inner}`}>
            <div className={styles.navLeftGroup}>
              <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
                <div className={styles.logoWrapper}>
                  <Image
                    src="https://bondmetal.ae/wp-content/uploads/2023/02/cropped-Asset-2@2x.png"
                    alt="Bondmetal Logo"
                    width={50}
                    height={58}
                    className={styles.logoImg}
                    priority
                  />
                </div>
              </Link>

              <ul className={styles.links}>
                <li>
                  <Link href="/" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>
                    Home<span className={styles.linkUnderline} />
                  </Link>
                </li>

                {topMenuItems.map(({ key, label, href, items }) => (
                  <li key={key} className={styles.dropdownWrap}
                    onMouseEnter={() => handleMouseEnter(key)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link href={href} className={`${styles.link} ${pathname.includes(key) ? styles.active : ''}`}>
                      {label}
                      <FiChevronDown size={14} className={styles.dropArrow} />
                      <span className={styles.linkUnderline} />
                    </Link>
                    <div className={`${styles.dropdown} ${activeDropdown === key ? styles.dropOpen : ''} ${key === 'fabrication' ? styles.megaDropdown : ''}`}>
                      {key === 'fabrication' ? (
                        <div className={styles.megaInner}>
                          <div className={styles.megaGrid}>
                            {items.map((col: any, idx: number) => (
                              <div key={idx} className={styles.megaCol}>
                                <h4 className={styles.megaTitle}>{col.title}</h4>
                                {col.items.map((item: any) => (
                                  <Link key={item.href} href={item.href} className={styles.megaItem}>
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className={styles.dropdownInner}>
                          {items.map(({ href: dHref, label: dLabel }: any) => (
                            <Link key={dHref} href={dHref} className={styles.dropItem}>
                              {dLabel}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                ))}

                <li>
                  <Link href="/about" className={`${styles.link} ${pathname === '/about' ? styles.active : ''}`}>
                    About<span className={styles.linkUnderline} />
                  </Link>
                </li>
              </ul>
            </div>

            <Link href="/contact" className={styles.contactBtnNav}>Contact Us</Link>

            <button
              className={styles.hamburger}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={28} />
            </button>
          </div>
        </nav>
      </header>

      {/* GSAP Mobile Menu */}
      <div className={styles.mobileMenuWrapper}>
        <div 
          ref={overlayRef}
          className={styles.mobileOverlay} 
          onClick={() => setMenuOpen(false)}
          style={{ opacity: 0, display: 'none' }}
        />

        <div 
          ref={drawerRef}
          className={styles.mobileDrawer}
          style={{ transform: 'translateX(100%)' }}
        >
          <div className={styles.mobileHeader}>
            <Image
              src="https://bondmetal.ae/wp-content/uploads/2023/02/cropped-Asset-2@2x.png"
              alt="Logo" width={30} height={35} className={styles.logoImg}
            />
            <button className={styles.closeBtn} onClick={() => setMenuOpen(false)}>
              <FiX size={28} />
            </button>
          </div>

          <div className={styles.mobileNavLinks}>
            <Link href="/" className={`${styles.mobLink} ${pathname === '/' ? styles.mobActive : ''}`} onClick={() => setMenuOpen(false)}>Home</Link>

            {topMenuItems.map(({ key, label, items }) => (
              <div key={key} className={styles.mobAccordionBlock}>
                <button
                  className={styles.mobAccordionToggle}
                  onClick={(e) => toggleAccordion(e, key)}
                >
                  <span className={`${pathname.includes(key) ? styles.mobActive : ''}`}>{label}</span>
                  <FiChevronDown size={18} className={`${styles.mobChevron} ${activeAccordion === key ? styles.chevOpen : ''}`} />
                </button>

                <div 
                  className={styles.mobAccordionBody}
                  style={{ 
                    height: activeAccordion === key ? 'auto' : 0,
                    overflow: 'hidden',
                    transition: 'height 0.3s ease'
                  }}
                >
                  {key === 'fabrication' ? (
                    items.map((col: any) => (
                      <div key={col.title} className={styles.mobSubCol}>
                        <h5 className={styles.mobSubTitle}>{col.title}</h5>
                        {col.items.map((item: any) => (
                          <Link key={item.href} href={item.href} className={styles.mobSubLink} onClick={() => setMenuOpen(false)}>{item.label}</Link>
                        ))}
                      </div>
                    ))
                  ) : (
                    items.map((item: any) => (
                      <Link key={item.href} href={item.href} className={styles.mobSubLink} onClick={() => setMenuOpen(false)}>{item.label}</Link>
                    ))
                  )}
                </div>
              </div>
            ))}

            <Link href="/about" className={`${styles.mobLink} ${pathname === '/about' ? styles.mobActive : ''}`} onClick={() => setMenuOpen(false)}>About Us</Link>
            <Link href="/contact" className={styles.mobContactBtn} onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        </div>
      </div>
    </>
  );
}
