'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './Header.module.scss';
import { EmailIcon, HeartIcon, Logo, PhoneIcon, SearchIcon, ShopingIcon, UserIcon } from '../icon/icon';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      {/* ── Top Bar ── */}
      <div className={styles.topbar}>
        <div className={`container ${styles.topbar__inner}`}>
          <div className={styles.topbar__left}>
            <div className={styles.topbar__items}>
              <PhoneIcon />
              <span>082006620</span>
            </div>
            |
            <div className={styles.topbar__items}>
              <EmailIcon />
              <span>mrdealie@gmail.com</span>
            </div>
          </div>
          <div className={styles.topbar__right}>
            <Link href="/login">Login</Link>
            <span className={styles.topbar__divider}>|</span>
            <Link href="/register">Register</Link>
          </div>
        </div>
      </div>

      {/* ── Main Nav ── */}
      <nav className={styles.nav}>
        <div className={`container ${styles.nav__inner}`}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <Logo />
          </Link>

          {/* Desktop Links */}
          <ul className={styles.nav__links}>
            <li><Link href="/" className={styles['nav__link--active']}>Home</Link></li>
            <li><Link href="/shop">Shop</Link></li>
            <li className={styles.nav__dropdown}>
              <button>
                Categories 
              </button>
            </li>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/contact">Contact us</Link></li>
          </ul>

          {/* Actions */}
          <div className={styles.nav__actions}>
            {/* Search */}
            <div className={styles.search}>
              <input type="text" placeholder="Search products…" />
              <button aria-label="Search">
                <SearchIcon />
              </button>
            </div>
            <button className={styles.icon_btn} aria-label="Wishlist">
              <UserIcon />
            </button>
            {/* Wishlist */}
            <button className={styles.icon_btn} aria-label="Wishlist">
              <HeartIcon />
            </button>

            {/* Cart */}
            <button className={styles.icon_btn} aria-label="Cart">
              <ShopingIcon />
              <span className={styles.cart_badge}>3</span>
            </button>

            {/* Hamburger */}
            <button
              className={styles.hamburger}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className={styles.mobile_menu}>
          <ul>
            <li><Link href="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
            <li><Link href="/about" onClick={() => setMenuOpen(false)}>About us</Link></li>
            <li><Link href="/contact" onClick={() => setMenuOpen(false)}>Contact us</Link></li>
            <li><Link href="/login" onClick={() => setMenuOpen(false)}>Login</Link></li>
            <li><Link href="/register" onClick={() => setMenuOpen(false)}>Register</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
}
