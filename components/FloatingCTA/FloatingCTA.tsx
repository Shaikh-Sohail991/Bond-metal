'use client';

import { Phone, MessageCircle } from 'lucide-react';
import styles from './FloatingCTA.module.css';

export default function FloatingCTA() {
  const phoneNumber = '+971504132803';
  const whatsappNumber = '971504132803';

  return (
    <div className={styles.wrapper}>
      {/* Call Button */}
      <a
        href={`tel:${phoneNumber}`}
        className={styles.floatBtn}
        aria-label="Call Bondmetal Fabrication"
      >
        <div className={styles.iconRing} />
        <Phone size={24} className={styles.icon} />
        <span className={styles.label}>Call Us</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.waBtn}
        aria-label="WhatsApp Bondmetal Fabrication"
      >
        <MessageCircle size={28} className={styles.waIcon} />
        <div className={styles.waRipple} />
      </a>
    </div>
  );
}
