import Link from 'next/link';
import Image from 'next/image';
import { FiMail, FiPhone, FiMapPin, FiChevronRight, FiFacebook, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi';
import styles from './Footer.module.css';

const quickLinks = [
  { href: '/services/sheet-bending', label: 'Sheet Bending in U.A.E' },
  { href: '/services/sheet-rolling', label: 'Sheet Rolling' },
  { href: '/services/brackets-fabrication', label: 'Brackets Fabrication' },
  { href: '/services/stainless-steel-fabrication', label: 'Stainless Steel Fabrication' },
  { href: '/services/glass-fabrication', label: 'Glass Fabrication' },
  { href: '/services/aluminium-fabrication', label: 'Aluminium Fabrication Works' },
  { href: '/services/bollard-design', label: 'Bollard Design' },
];

const touchLinks = [
  { href: '/handrails-bollards-installation', label: 'Handrails and Bollards Installation' },
  { href: '/canopy-fabrication', label: 'Canopy Fabrication' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>

          {/* Brand Column */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoWrapper}>
                <Image
                  src="https://bondmetal.ae/wp-content/uploads/2023/02/cropped-Asset-2@2x.png"
                  alt="Bondmetal Logo"
                  width={60}
                  height={70}
                  className={styles.logoImg}
                />
              </div>
            </Link>
            <p className={styles.brandDesc}>
              We specialize in ACP cladding in Dubai. Our expertise in ACP cladding projects is unmatched,
              supported by cutting-edge technology and skilled installation teams.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialIcon}><FiFacebook size={20} /></a>
              <a href="#" className={styles.socialIcon}><FiInstagram size={20} /></a>
              <a href="#" className={styles.socialIcon}><FiLinkedin size={20} /></a>
              <a href="#" className={styles.socialIcon}><FiYoutube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <ul className={styles.links}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    <FiChevronRight size={14} className={styles.linkArrow} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Get In Touch</h3>
            <ul className={styles.links}>
              {touchLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    <FiChevronRight size={14} className={styles.linkArrow} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contact Info</h3>
            <div className={styles.contactItems}>
              <a href="mailto:info@bondmetal.ae" className={styles.contactItem}>
                <FiMail size={18} className={styles.contactIcon} />
                <span>info@bondmetal.ae</span>
              </a>
              <a href="tel:+971504132803" className={styles.contactItem}>
                <FiPhone size={18} className={styles.contactIcon} />
                <span>+971 50 413 2803</span>
              </a>
              <div className={styles.contactItem}>
                <FiMapPin size={18} className={styles.contactIcon} />
                <span>M-37 Musaffah, Abu Dhabi - U.A.E.</span>
              </div>
            </div>

            {/* Google Maps Integration */}
            <div className={styles.mapWrap}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3635.467364117036!2d54.49658231502446!3d24.316083084313594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e40e676999999%3A0xc3f5a0e676999999!2sBond%20Metal%20Fabrication%20L.L.C!5e0!3m2!1sen!2sae!4v1682333456789!5m2!1sen!2sae"
                className={styles.map}
                loading="lazy"
                title="Google Maps Musaffah Bondmetal"
                allowFullScreen
              ></iframe>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={styles.bottom}>
          <div className={styles.bottomContent}>
            <p className={styles.copy}>
              {year} © All rights reserved.
            </p>
            <p className={styles.powered}>
              powered by: <span>Digi impact</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
