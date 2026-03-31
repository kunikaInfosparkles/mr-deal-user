'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../login/login.module.scss';
import fpStyles from './forgot-password.module.scss';

export default function ForgotPasswordPage() {
  const [email, setEmail]     = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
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
            <h2 className={styles.brand_panel__heading}>Reset Your<br />Password</h2>
            <p className={styles.brand_panel__sub}>
              No worries — it happens to everyone. We&apos;ll send you a secure reset link.
            </p>
          </div>
          <div className={styles.brand_panel__features}>
            {['Secure reset link', 'Expires in 15 minutes', 'Check spam if not received'].map((f) => (
              <div key={f} className={styles.feature_item}>
                <span className={styles.feature_item__dot} />
                {f}
              </div>
            ))}
          </div>
          <p className={styles.brand_panel__watermark} aria-hidden="true">Reset</p>
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className={styles.form_panel}>
        <div className={styles.form_panel__inner}>
          {!submitted ? (
            <>
              <div className={styles.form_head}>
                <div className={fpStyles.icon_wrap}>
                  <span>🔑</span>
                </div>
                <h1 className={styles.form_head__title}>Forgot Password?</h1>
                <p className={styles.form_head__sub}>
                  Enter your email and we&apos;ll send you a reset link.
                </p>
              </div>

              <form className={styles.form} onSubmit={handleSubmit} noValidate>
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
                    />
                  </div>
                </div>

                <button type="submit" className={styles.submit_btn}>
                  Send Reset Link
                </button>
              </form>

              <p className={fpStyles.back_link}>
                <Link href="/login" className={styles.form_link}>← Back to Login</Link>
              </p>
            </>
          ) : (
            <div className={fpStyles.success}>
              <div className={fpStyles.success__icon}>📧</div>
              <h2 className={fpStyles.success__title}>Check Your Email</h2>
              <p className={fpStyles.success__sub}>
                We&apos;ve sent a password reset link to <strong>{email}</strong>. It expires in 15 minutes.
              </p>
              <Link href="/login" className={styles.submit_btn + ' ' + fpStyles.success__btn}>
                Back to Login
              </Link>
              <button className={fpStyles.resend_btn} onClick={() => setSubmitted(false)}>
                Didn&apos;t receive it? Resend
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
