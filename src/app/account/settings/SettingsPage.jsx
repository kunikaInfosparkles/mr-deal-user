'use client';

import { useState } from 'react';
import AccountLayout from '../../../components/AccountLayout/AccountLayout';
import styles from './settings.module.scss';

export default function AccountSettingsPage() {
  const [profile, setProfile] = useState({
    firstName: 'Ahmed', lastName: 'Al-Rashid',
    email: 'ahmed@example.com', phone: '+1 800 000 0000',
  });
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [saved, setSaved] = useState(false);

  const updateProfile = (k, v) => setProfile((p) => ({ ...p, [k]: v }));
  const updatePass    = (k, v) => setPasswords((p) => ({ ...p, [k]: v }));

  const handleSave = (e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 3000); };

  return (
    <AccountLayout breadcrumb="Account Settings" title="Account Settings">
      <div className={styles.settings}>

        {/* ── Profile Info ── */}
        <section className={styles.section}>
          <h3 className={styles.section__title}>Personal Information</h3>
          <form className={styles.form} onSubmit={handleSave}>
            <div className={styles.form_row}>
              {[
                { id: 'firstName', label: 'First Name', value: profile.firstName },
                { id: 'lastName',  label: 'Last Name',  value: profile.lastName  },
              ].map((f) => (
                <div key={f.id} className={styles.field}>
                  <label htmlFor={f.id} className={styles.field__label}>{f.label}</label>
                  <input
                    id={f.id} type="text" className={styles.field__input}
                    value={f.value} onChange={(e) => updateProfile(f.id, e.target.value)}
                  />
                </div>
              ))}
            </div>

            <div className={styles.form_row}>
              {[
                { id: 'email', label: 'Email Address', type: 'email', value: profile.email },
                { id: 'phone', label: 'Phone Number',  type: 'tel',   value: profile.phone },
              ].map((f) => (
                <div key={f.id} className={styles.field}>
                  <label htmlFor={f.id} className={styles.field__label}>{f.label}</label>
                  <input
                    id={f.id} type={f.type} className={styles.field__input}
                    value={f.value} onChange={(e) => updateProfile(f.id, e.target.value)}
                  />
                </div>
              ))}
            </div>

            <div className={styles.form_footer}>
              <button type="submit" className={styles.save_btn}>Save Changes</button>
              {saved && <span className={styles.saved_msg}>✓ Changes saved!</span>}
            </div>
          </form>
        </section>

        {/* ── Change Password ── */}
        <section className={styles.section}>
          <h3 className={styles.section__title}>Change Password</h3>
          <form className={styles.form} onSubmit={handleSave}>
            {[
              { id: 'current', label: 'Current Password', value: passwords.current },
              { id: 'newPass', label: 'New Password',     value: passwords.newPass },
              { id: 'confirm', label: 'Confirm Password', value: passwords.confirm },
            ].map((f) => (
              <div key={f.id} className={styles.field}>
                <label htmlFor={`pass-${f.id}`} className={styles.field__label}>{f.label}</label>
                <input
                  id={`pass-${f.id}`} type="password" className={styles.field__input}
                  value={f.value} onChange={(e) => updatePass(f.id, e.target.value)}
                  placeholder="••••••••"
                />
              </div>
            ))}
            <div className={styles.form_footer}>
              <button type="submit" className={styles.save_btn}>Update Password</button>
            </div>
          </form>
        </section>

        {/* ── Danger Zone ── */}
        <section className={`${styles.section} ${styles['section--danger']}`}>
          <h3 className={styles.section__title}>Danger Zone</h3>
          <p className={styles.danger_text}>
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <button className={styles.delete_btn}>Delete My Account</button>
        </section>
      </div>
    </AccountLayout>
  );
}
