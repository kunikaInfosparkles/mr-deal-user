'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './login.module.scss';

export default function LoginPage() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // auth integration point
  };

  return (
    <main className={styles.auth_page}>
      {/* ── Left Brand Panel ── */}
      <div className={styles.brand_panel}>
        <div className={styles.brand_panel__inner}>
          <div className={styles.logo}>
            <div className={styles.logo__icon}>🌿</div>
            <div className={styles.logo__text}>
              <span className={styles.logo__name}>Mr Deal</span>
              <span className={styles.logo__tag}>Eco Products</span>
            </div>
          </div>

          <div className={styles.brand_panel__copy}>
            <h2 className={styles.brand_panel__heading}>
              Good Quality<br />Products
            </h2>
            <p className={styles.brand_panel__sub}>
              Join thousands of businesses choosing eco-friendly solutions for a better planet.
            </p>
          </div>

          <div className={styles.brand_panel__features}>
            {['100% Compostable', 'Bulk B2B Pricing', 'Free Shipping over $50', 'Easy Returns'].map((f) => (
              <div key={f} className={styles.feature_item}>
                <span className={styles.feature_item__dot} />
                {f}
              </div>
            ))}
          </div>

          {/* decorative watermark */}
          <p className={styles.brand_panel__watermark} aria-hidden="true">Mr Deal</p>
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className={styles.form_panel}>
        <div className={styles.form_panel__inner}>
          <div className={styles.form_head}>
            <h1 className={styles.form_head__title}>Welcome Back</h1>
            <p className={styles.form_head__sub}>
              Don&apos;t have an account?{' '}
              <Link href="/register" className={styles.form_link}>Create one</Link>
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className={styles.field}>
              <label htmlFor="email" className={styles.field__label}>Email Address</label>
              <div className={styles.field__wrap}>
                <span className={styles.field__icon}>✉</span>
                <input
                  id="email"
                  type="email"
                  className={styles.field__input}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div className={styles.field}>
              <div className={styles.field__label_row}>
                <label htmlFor="password" className={styles.field__label}>Password</label>
                <Link href="/forgot-password" className={styles.form_link}>Forgot password?</Link>
              </div>
              <div className={styles.field__wrap}>
                <span className={styles.field__icon}>🔒</span>
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  className={styles.field__input}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className={styles.field__toggle}
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className={styles.checkbox}>
              <input type="checkbox" />
              <span className={styles.checkbox__box} />
              <span className={styles.checkbox__label}>Remember me for 30 days</span>
            </label>

            <button type="submit" className={styles.submit_btn}>
              Sign In
            </button>
          </form>

          <div className={styles.divider}>
            <span />
            <p>or continue with</p>
            <span />
          </div>

          <div className={styles.social_btns}>
            <button className={styles.social_btn}>
              <span>G</span> Google
            </button>
            <button className={styles.social_btn}>
              <span>f</span> Facebook
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
