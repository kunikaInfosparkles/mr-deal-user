'use client';

import { useState } from 'react';
import styles from './contact.module.scss';

const contactInfo = [
  { icon: '📍', title: 'Our Address',     lines: ['123 Eco Street', 'Green City, Earth 00100'] },
  { icon: '📞', title: 'Phone Number',    lines: ['+1 800 000 0000', 'Mon–Fri, 9am–6pm'] },
  { icon: '✉',  title: 'Email Address',   lines: ['hello@mrdeal.com', 'support@mrdeal.com'] },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent]  = useState(false);

  const update = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className={styles.contact_page}>
      {/* ── Hero Bar ── */}
      <div className={styles.hero_bar}>
        <div className="container">
          <p className={styles.hero_bar__eyebrow}>Get In Touch</p>
          <h1 className={styles.hero_bar__title}>Contact Us</h1>
          <p className={styles.hero_bar__sub}>
            We&apos;d love to hear from you. Send us a message and we&apos;ll respond within 24 hours.
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>

          {/* ── Info Column ── */}
          <aside className={styles.info_col}>
            <h2 className={styles.info_col__title}>Contact Information</h2>
            <p className={styles.info_col__sub}>
              Reach out through any of the channels below or fill in the form.
            </p>

            <div className={styles.contact_items}>
              {contactInfo.map((item) => (
                <div key={item.title} className={styles.contact_item}>
                  <div className={styles.contact_item__icon}>{item.icon}</div>
                  <div>
                    <p className={styles.contact_item__title}>{item.title}</p>
                    {item.lines.map((line) => (
                      <p key={line} className={styles.contact_item__line}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className={styles.social}>
              <p className={styles.social__label}>Follow us</p>
              <div className={styles.social__links}>
                {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((s) => (
                  <a key={s} href="#" className={styles.social__link} aria-label={s}>
                    {s[0]}
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className={styles.map_placeholder}>
              <span>🗺️</span>
              <p>View on Google Maps</p>
            </div>
          </aside>

          {/* ── Form Column ── */}
          <section className={styles.form_col}>
            <h2 className={styles.form_col__title}>Send a Message</h2>

            {!sent ? (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.form_row}>
                  <div className={styles.field}>
                    <label htmlFor="name" className={styles.field__label}>Full Name *</label>
                    <input
                      id="name" type="text" className={styles.field__input}
                      placeholder="John Doe" value={form.name}
                      onChange={(e) => update('name', e.target.value)} required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email" className={styles.field__label}>Email Address *</label>
                    <input
                      id="email" type="email" className={styles.field__input}
                      placeholder="you@example.com" value={form.email}
                      onChange={(e) => update('email', e.target.value)} required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="subject" className={styles.field__label}>Subject</label>
                  <input
                    id="subject" type="text" className={styles.field__input}
                    placeholder="How can we help?" value={form.subject}
                    onChange={(e) => update('subject', e.target.value)}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="message" className={styles.field__label}>Message *</label>
                  <textarea
                    id="message" rows={6} className={styles.field__textarea}
                    placeholder="Tell us more about your enquiry…"
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)} required
                  />
                </div>

                <button type="submit" className={styles.submit_btn}>
                  Send Message →
                </button>
              </form>
            ) : (
              <div className={styles.success}>
                <div className={styles.success__icon}>✅</div>
                <h3 className={styles.success__title}>Message Sent!</h3>
                <p className={styles.success__sub}>
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button className={styles.reset_btn} onClick={() => { setForm({ name: '', email: '', subject: '', message: '' }); setSent(false); }}>
                  Send Another Message
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
