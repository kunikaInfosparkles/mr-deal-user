'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './AccountLayout.module.scss';

const navItems = [
  { href: '/account/orders',    icon: '📦', label: 'My Orders'        },
  { href: '/account/addresses', icon: '📍', label: 'My Addresses'     },
  { href: '/account/wishlist',  icon: '♡',  label: 'My Wishlist'      },
  { href: '/account/settings',  icon: '⚙',  label: 'Account Settings' },
];

export default function AccountLayout({ children, breadcrumb, title }) {
  const pathname = usePathname();

  return (
    <main className={styles.account_page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className="container">
          <nav aria-label="breadcrumb">
            <Link href="/">Home</Link>
            <span> / </span>
            <Link href="/account/orders">My Account</Link>
            <span> / </span>
            <span>{breadcrumb}</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>

          {/* ── Sidebar ── */}
          <aside className={styles.sidebar}>
            <h2 className={styles.sidebar__heading}>My Account</h2>

            <nav className={styles.sidebar__nav}>
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <div key={item.href}>
                    <Link
                      href={item.href}
                      className={`${styles.nav_item} ${active ? styles['nav_item--active'] : ''}`}
                    >
                      <span className={styles.nav_item__icon}>{item.icon}</span>
                      {item.label}
                    </Link>
                    <div className={styles.nav_divider} />
                  </div>
                );
              })}

              {/* Logout */}
              <button className={styles.nav_logout}>
                <span className={styles.nav_item__icon}>🚪</span>
                Logout
              </button>
            </nav>
          </aside>

          {/* ── Content ── */}
          <section className={styles.content}>
            <h1 className={styles.content__title}>{title}</h1>
            {children}
          </section>
        </div>
      </div>
    </main>
  );
}
