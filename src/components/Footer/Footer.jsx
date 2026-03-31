import Link from 'next/link';
import styles from './Footer.module.scss';
import { EmailIcon, FacebookIcon, InstaIcon, LinkedinIcon, LocationIcon, Logo, PhoneIcon } from '../icon/icon';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__bg} />

      <div className={`container ${styles.footer__inner}`}>
        {/* Divider top */}
        <div className={styles.footer__divider} />

        {/* Main grid */}
        <div className={styles.footer__grid}>
          {/* Brand column */}
          <div className={styles.footer__brand}>
            <div className={styles.logo}>
              <Logo />
            </div>
            <p className={styles.footer__desc}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s,
            </p>
            <div className={styles.footer__social}>
              <a href="#" aria-label="Facebook" className={styles.social_icon}><FacebookIcon /></a>
              <a href="#" aria-label="Instagram" className={styles.social_icon}><InstaIcon /></a>
              <a href="#" aria-label="Twitter" className={styles.social_icon}><LinkedinIcon /></a>
            </div>
          </div>

          {/* Links */}
          <div className={styles.footer__col}>
            <h4 className={styles.footer__heading}>Links</h4>
            <ul className={styles.footer__list}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/shop">Shop</Link></li>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
            </ul>
          </div>

          {/* Accounts */}
          <div className={styles.footer__col}>
            <h4 className={styles.footer__heading}>Accounts</h4>
            <ul className={styles.footer__list}>
              <li><Link href="/login">Login</Link></li>
              <li><Link href="/register">Register</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.footer__col}>
            <h4 className={styles.footer__heading}>Contact us</h4>
            <ul className={`${styles.footer__list} ${styles.footer__contact}`}>
              <li>
                <span className={styles.contact_icon}><LocationIcon /></span>
                123 Eco Street, Green City, Earth
              </li>
              <li>
                <span className={styles.contact_icon}><PhoneIcon /></span>
                +1 800 000 0000
              </li>
              <li>
                <span className={styles.contact_icon}><EmailIcon /></span>
                hello@mrdeal.com
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + Copyright */}
        <div className={styles.footer__divider} />
        <div className={styles.footer__bottom}>
          <p>Copyright © 2026 Mr Deal, All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
