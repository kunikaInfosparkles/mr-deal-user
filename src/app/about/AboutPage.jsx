import Link from 'next/link';
import styles from './about.module.scss';

const stats = [
  { value: '10K+',  label: 'Happy Customers'  },
  { value: '500+',  label: 'Products'          },
  { value: '50+',   label: 'Brand Partners'    },
  { value: '15+',   label: 'Years Experience'  },
];

const values = [
  { icon: '🌱', title: 'Sustainability First',  desc: 'Every product we offer is compostable, recycled, or sustainably sourced. We refuse to compromise on our environmental standards.' },
  { icon: '🤝', title: 'B2B Partnership',        desc: 'We partner directly with businesses, restaurants, and event organisers to provide bulk pricing with white-glove service.' },
  { icon: '✅', title: 'Quality Guaranteed',     desc: 'All products are independently tested and certified. If you are not satisfied, we offer hassle-free returns.' },
  { icon: '🚀', title: 'Fast Fulfilment',        desc: 'Orders placed before 2pm ship same day. Bulk B2B orders receive dedicated account management and priority dispatch.' },
];

const team = [
  { name: 'Ahmed Al-Rashid',  role: 'Founder & CEO',      emoji: '👨‍💼' },
  { name: 'Sara Malik',       role: 'Head of Operations',  emoji: '👩‍💼' },
  { name: 'James Carter',     role: 'B2B Sales Director',  emoji: '👨‍💼' },
  { name: 'Priya Sharma',     role: 'Sustainability Lead',  emoji: '👩‍🔬' },
];

export default function AboutPage() {
  return (
    <main className={styles.about_page}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.hero__bg} aria-hidden="true" />
        <div className={`container ${styles.hero__inner}`}>
          <p className={styles.hero__eyebrow}>Our Story</p>
          <h1 className={styles.hero__title}>About Mr Deal</h1>
          <p className={styles.hero__sub}>
            We believe every business has the power to make a positive difference.
            Mr Deal was founded to make eco-friendly disposables accessible, affordable, and reliable for everyone.
          </p>
          <div className={styles.hero__actions}>
            <Link href="/shop" className="btn-outline">Shop Now →</Link>
            <Link href="/contact" className={styles.hero__link}>Get in Touch</Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className={styles.stats_bar}>
        <div className="container">
          <div className={styles.stats_grid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.stat__value}>{s.value}</span>
                <span className={styles.stat__label}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className={`section ${styles.mission}`}>
        <div className="container">
          <div className={styles.mission__grid}>
            <div className={styles.mission__visual}>
              <div className={styles.mission__img}>
                <span>🌿</span>
              </div>
              <div className={styles.mission__badge}>
                <span className={styles.mission__badge_num}>2009</span>
                <span className={styles.mission__badge_text}>Founded</span>
              </div>
            </div>
            <div className={styles.mission__copy}>
              <p className={styles.eyebrow}>Our Mission</p>
              <h2 className={styles.section_title}>Sustainable Packaging<br />for Everyone</h2>
              <p className={styles.body_text}>
                Mr Deal started with a simple idea: eco-friendly packaging should not cost more than conventional alternatives.
                Today we serve over 10,000 businesses across the region, from small cafés to large catering operations.
              </p>
              <p className={styles.body_text}>
                We work directly with certified manufacturers and cut out the middlemen, passing the savings on to you.
                Our commitment goes beyond products — we invest in community education, composting initiatives, and supplier sustainability audits.
              </p>
              <Link href="/shop" className="btn-outline">Explore Products →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className={`section ${styles.values}`}>
        <div className="container">
          <div className={styles.values__head}>
            <p className={styles.eyebrow}>What We Stand For</p>
            <h2 className={styles.section_title}>Our Core Values</h2>
          </div>
          <div className={styles.values__grid}>
            {values.map((v) => (
              <div key={v.title} className={styles.value_card}>
                <div className={styles.value_card__icon}>{v.icon}</div>
                <h3 className={styles.value_card__title}>{v.title}</h3>
                <p className={styles.value_card__desc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className={`section ${styles.team}`}>
        <div className="container">
          <div className={styles.team__head}>
            <p className={styles.eyebrow}>The People</p>
            <h2 className={styles.section_title}>Meet Our Team</h2>
          </div>
          <div className={styles.team__grid}>
            {team.map((m) => (
              <div key={m.name} className={styles.member}>
                <div className={styles.member__avatar}>{m.emoji}</div>
                <h3 className={styles.member__name}>{m.name}</h3>
                <p className={styles.member__role}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className={styles.cta_banner}>
        <div className="container">
          <div className={styles.cta_banner__inner}>
            <div className={styles.cta_banner__copy}>
              <h2 className={styles.cta_banner__title}>Ready to Go Green?</h2>
              <p className={styles.cta_banner__sub}>
                Join thousands of businesses making the switch to eco-friendly packaging.
              </p>
            </div>
            <div className={styles.cta_banner__actions}>
              <Link href="/shop" className="btn-outline">Shop Now →</Link>
              <Link href="/contact" className={styles.cta_outline_dark}>Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
