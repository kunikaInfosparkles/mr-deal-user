'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../login/login.module.scss';
import regStyles from './register.module.scss';

export default function RegisterPage() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', agree: false,
  });
  const [showPass, setShowPass] = useState(false);

  const update = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  return (
    <main className={styles.auth_page}>
      {/* Brand Panel */}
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
            <h2 className={styles.brand_panel__heading}>Join the<br />Eco Movement</h2>
            <p className={styles.brand_panel__sub}>
              Create your account and start ordering premium eco-friendly products at wholesale prices.
            </p>
          </div>
          <div className={styles.brand_panel__features}>
            {['Exclusive member pricing', 'B2B bulk discounts', 'Order history & tracking', 'Saved addresses'].map((f) => (
              <div key={f} className={styles.feature_item}>
                <span className={styles.feature_item__dot} />{f}
              </div>
            ))}
          </div>
          <p className={styles.brand_panel__watermark} aria-hidden="true">Join Us</p>
        </div>
      </div>

      {/* Form Panel */}
      <div className={styles.form_panel}>
        <div className={`${styles.form_panel__inner} ${regStyles.form_inner_wide}`}>
          <div className={styles.form_head}>
            <h1 className={styles.form_head__title}>Create Account</h1>
            <p className={styles.form_head__sub}>
              Already have an account?{' '}
              <Link href="/login" className={styles.form_link}>Sign in</Link>
            </p>
          </div>

          <form className={styles.form} noValidate>
            {/* Name row */}
            <div className={regStyles.field_row}>
              <div className={styles.field}>
                <label htmlFor="firstName" className={styles.field__label}>First Name</label>
                <div className={styles.field__wrap}>
                  <span className={styles.field__icon}>👤</span>
                  <input
                    id="firstName" type="text" className={styles.field__input}
                    placeholder="John" value={form.firstName}
                    onChange={(e) => update('firstName', e.target.value)} required
                  />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="lastName" className={styles.field__label}>Last Name</label>
                <div className={styles.field__wrap}>
                  <span className={styles.field__icon}>👤</span>
                  <input
                    id="lastName" type="text" className={styles.field__input}
                    placeholder="Doe" value={form.lastName}
                    onChange={(e) => update('lastName', e.target.value)} required
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className={styles.field}>
              <label htmlFor="reg-email" className={styles.field__label}>Email Address</label>
              <div className={styles.field__wrap}>
                <span className={styles.field__icon}>✉</span>
                <input
                  id="reg-email" type="email" className={styles.field__input}
                  placeholder="you@example.com" value={form.email}
                  onChange={(e) => update('email', e.target.value)} required
                />
              </div>
            </div>

            {/* Phone */}
            <div className={styles.field}>
              <label htmlFor="phone" className={styles.field__label}>Phone Number</label>
              <div className={styles.field__wrap}>
                <span className={styles.field__icon}>📞</span>
                <input
                  id="phone" type="tel" className={styles.field__input}
                  placeholder="+1 800 000 0000" value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                />
              </div>
            </div>

            {/* Password row */}
            <div className={regStyles.field_row}>
              <div className={styles.field}>
                <label htmlFor="reg-pass" className={styles.field__label}>Password</label>
                <div className={styles.field__wrap}>
                  <span className={styles.field__icon}>🔒</span>
                  <input
                    id="reg-pass" type={showPass ? 'text' : 'password'} className={styles.field__input}
                    placeholder="Min. 8 characters" value={form.password}
                    onChange={(e) => update('password', e.target.value)} required
                  />
                  <button type="button" className={styles.field__toggle} onClick={() => setShowPass(!showPass)}>
                    {showPass ? '🙈' : '👁'}
                  </button>
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="reg-confirm" className={styles.field__label}>Confirm Password</label>
                <div className={styles.field__wrap}>
                  <span className={styles.field__icon}>🔒</span>
                  <input
                    id="reg-confirm" type="password" className={styles.field__input}
                    placeholder="Repeat password" value={form.confirm}
                    onChange={(e) => update('confirm', e.target.value)} required
                  />
                </div>
              </div>
            </div>

            {/* Terms */}
            <label className={styles.checkbox}>
              <input type="checkbox" checked={form.agree} onChange={(e) => update('agree', e.target.checked)} />
              <span className={styles.checkbox__box} />
              <span className={styles.checkbox__label}>
                I agree to the{' '}
                <Link href="/terms" className={styles.form_link}>Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className={styles.form_link}>Privacy Policy</Link>
              </span>
            </label>

            <button type="submit" className={styles.submit_btn} disabled={!form.agree}>
              Create Account
            </button>
          </form>

          <div className={styles.divider}><span /><p>or sign up with</p><span /></div>
          <div className={styles.social_btns}>
            <button className={styles.social_btn}><span>G</span> Google</button>
            <button className={styles.social_btn}><span>f</span> Facebook</button>
          </div>
        </div>
      </div>
    </main>
  );
}
