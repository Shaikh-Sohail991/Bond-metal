'use client';

import React from 'react';
import { FiMail, FiPhone, FiFacebook, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi';
import styles from './Topbar.module.css';

const Topbar = () => {
  return (
    <div className={styles.topbar}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.contactInfo}>
            <a href="mailto:info@bondmetal.ae" className={styles.item}>
              <FiMail size={14} className={styles.icon} />
              <span>info@bondmetal.ae</span>
            </a>
            <a href="tel:+971504132803" className={styles.item}>
              <FiPhone size={14} className={styles.icon} />
              <span>+971 50 413 2803</span>
            </a>
          </div>
          
          <div className={styles.socials}>
            <a href="https://facebook.com/bondmetalfabricationllc" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
              <FiFacebook size={16} />
            </a>
            <a href="#" className={styles.socialIcon}>
              <FiInstagram size={16} />
            </a>
            <a href="#" className={styles.socialIcon}>
              <FiLinkedin size={16} />
            </a>
            <a href="#" className={styles.socialIcon}>
              <FiYoutube size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
