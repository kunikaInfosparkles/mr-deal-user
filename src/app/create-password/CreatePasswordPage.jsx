'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../login/login.module.scss';
import cpStyles from './create-password.module.scss';

function StrengthBar({ password }) {
  const getStrength = (p) => {
    let score = 0;
    if (p.length >= 8)           score++;
    if (/[A-Z]/.test(p))         score++;
    if (/[0-9]/.test(p))         score++;
    if (/[^A-Za-z0-9]/.test(p))  score++;
    return score;
  };

  const strength = getStrength(password);
  const labels   = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors   = ['', '#e03030', '#e07830', '#d4a017', '#2a7a2a'];

  if (!password) return null;

  return (
    <div className={cpStyles.strength}>
      <div className={cpStyles.strength__bars}>
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className={cpStyles.strength__bar}
            style={{ background: n <= strength ? colors[strength] : 'rgba(37,32,26,0.12)' }}
          />
        ))}
      </div>
      <span className={cpStyles.strength__label} style={{ color: colors[strength] }}>
        {labels[strength]}
      </span>
    </div>
  );
}

export default function CreatePasswordPage() {
  const [password,  setPassword]  = useState('');
  const [confirm,   setConfirm]   = useState('');
  const [showPass,  setShowPass]  = useState(false);
  const [showConf,  setShowConf]  = useState(false);
  const [done,      setDone]      = useState(false);

  const match = password && confirm && password === confirm;
  const error = confirm && password !== confirm;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (match) setDone(true);
  };

  return (
    <main className={styles.auth_page}>
      {/* ── Brand Panel ── */}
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
            <h2 className={styles.brand_panel__heading}>Create New<br />Password</h2>
            <p className={styles.brand_panel__sub}>
              Choose a strong password to keep your account secure.
            </p>
          </div>
          <div className={styles.brand_panel__features}>
            {['At least 8 characters', 'Include uppercase & numbers', 'Use special characters'].map((f) => (
              <div key={f} className={styles.feature_item}>
                <span className={styles.feature_item__dot} />
                {f}
              </div>
            ))}
          </div>
          <p className={styles.brand_panel__watermark} aria-hidden="true">Secure</p>
        </div>
      </div>

      {/* ── Form Panel ── */}
      <div className={styles.form_panel}>
        <div className={styles.form_panel__inner}>
          {!done ? (
            <>
              <div className={styles.form_head}>
                <div className={cpStyles.icon_wrap}><span>🔐</span></div>
                <h1 className={styles.form_head__title}>New Password</h1>
                <p className={styles.form_head__sub}>Your new password must be different from previous ones.</p>
              </div>

              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                {/* Password */}
                <div className={styles.field}>
                  <label htmlFor="password" className={styles.field__label}>New Password</label>
                  <div className={styles.field__wrap}>
                    <span className={styles.field__icon}>🔒</span>
                    <input
                      id="password"
                      type={showPass ? 'text' : 'password'}
                      className={styles.field__input}
                      placeholder="Enter new password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button type="button" className={styles.field__toggle} onClick={() => setShowPass(!showPass)}>
                      {showPass ? '🙈' : '👁'}
                    </button>
                  </div>
                  <StrengthBar password={password} />
                </div>

                {/* Confirm */}
                <div className={styles.field}>
                  <label htmlFor="confirm" className={styles.field__label}>Confirm Password</label>
                  <div className={`${styles.field__wrap} ${error ? cpStyles['field__wrap--error'] : ''} ${match ? cpStyles['field__wrap--success'] : ''}`}>
                    <span className={styles.field__icon}>🔒</span>
                    <input
                      id="confirm"
                      type={showConf ? 'text' : 'password'}
                      className={styles.field__input}
                      placeholder="Confirm new password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      required
                    />
                    <button type="button" className={styles.field__toggle} onClick={() => setShowConf(!showConf)}>
                      {showConf ? '🙈' : '👁'}
                    </button>
                  </div>
                  {error && <p className={cpStyles.error_msg}>Passwords do not match</p>}
                  {match && <p className={cpStyles.success_msg}>✓ Passwords match</p>}
                </div>

                <button type="submit" className={styles.submit_btn} disabled={!match}>
                  Reset Password
                </button>
              </form>

              <p className={cpStyles.back_link}>
                <Link href="/login" className={styles.form_link}>← Back to Login</Link>
              </p>
            </>
          ) : (
            <div className={cpStyles.success}>
              <div className={cpStyles.success__icon}>✅</div>
              <h2 className={cpStyles.success__title}>Password Reset!</h2>
              <p className={cpStyles.success__sub}>
                Your password has been successfully reset. You can now sign in with your new password.
              </p>
              <Link href="/login" className={styles.submit_btn + ' ' + cpStyles.success__btn}>
                Sign In Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
