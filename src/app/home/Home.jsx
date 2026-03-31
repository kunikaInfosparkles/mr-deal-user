import Link from 'next/link';
import styles from './home.module.scss';
import { image } from '@/lib/helpers';

// ── Category data ────────────────────────────
const categories = [
  { id: 1, label: 'Cups',       icon: '☕' },
  { id: 2, label: 'Plates',     icon: '🍽️' },
  { id: 3, label: 'Bowls',      icon: '🥣' },
  { id: 4, label: 'Cutlery',    icon: '🍴' },
  { id: 5, label: 'Bags',       icon: '🛍️' },
  { id: 6, label: 'Straws',     icon: '🥤' },
  { id: 7, label: 'Containers', icon: '📦' },
  { id: 8, label: 'Wraps',      icon: '🌿' },
];

// ── Product card data ────────────────────────
const featuredProducts = [
  { id: 1, name: 'Compostable Paper Cup 8oz',   price: '$12.99', tag: 'New',  img: '/products/cup1.jpg' },
  { id: 2, name: 'Biodegradable Bowl Set',       price: '$18.50', tag: 'Hot',  img: '/products/bowl1.jpg' },
  { id: 3, name: 'Recycled Paper Plates x50',   price: '$9.99',  tag: null,   img: '/products/plate1.jpg' },
  { id: 4, name: 'Bamboo Cutlery Kit',           price: '$14.99', tag: 'Sale', img: '/products/cutlery1.jpg' },
];

const topSellingProducts = [
  { id: 5, name: 'Eco Coffee Cup 12oz',          price: '$11.49', tag: null,   img: '/products/cup2.jpg' },
  { id: 6, name: 'Sugarcane Bagasse Plates x30', price: '$7.99',  tag: 'Hot',  img: '/products/plate2.jpg' },
  { id: 7, name: 'Kraft Paper Bags x20',         price: '$6.99',  tag: null,   img: '/products/bag1.jpg' },
  { id: 8, name: 'PLA Drinking Straws x100',     price: '$4.99',  tag: 'Sale', img: '/products/straw1.jpg' },
  { id: 9, name: 'Corn Starch Cutlery x50',      price: '$8.99',  tag: null,   img: '/products/cutlery2.jpg' },
  { id: 10, name: 'Recycled Napkins x100',       price: '$3.99',  tag: null,   img: '/products/napkin1.jpg' },
  { id: 11, name: 'Bamboo Lid 12oz',             price: '$5.49',  tag: null,   img: '/products/lid1.jpg' },
  { id: 12, name: 'Wood Stirrers x200',          price: '$2.99',  tag: null,   img: '/products/stirrer1.jpg' },
];

const deals = [
  {
    id: 1,
    name: 'Bulk Pack: 200x Paper Cups',
    originalPrice: '$39.99',
    salePrice:     '$24.99',
    tag: '38% OFF',
    img: '/products/deal1.jpg',
  },
  {
    id: 2,
    name: 'Starter Eco Kit',
    originalPrice: '$59.99',
    salePrice:     '$42.00',
    tag: '30% OFF',
    img: '/products/deal2.jpg',
  },
];

const brands = [
  { id: 1, name: 'EcoCraft',   logo: '🌱' },
  { id: 2, name: 'GreenWare',  logo: '♻️' },
  { id: 3, name: 'NaturePack', logo: '🍃' },
  { id: 4, name: 'BioBowl',    logo: '🌾' },
  { id: 5, name: 'PureLeaf',   logo: '🌿' },
  { id: 6, name: 'EarthFirst', logo: '🌍' },
];

const b2bFeatures = [
  {
    icon: '🏪',
    title: 'Visit Our Store',
    desc: 'Browse our full catalog in-store and pick up your bulk orders same day.',
    link: 'Visit the store',
    href: '/shop',
  },
  {
    icon: '📘',
    title: 'Facebook Store',
    desc: 'Follow us on Facebook for exclusive deals, new arrivals, and B2B specials.',
    link: 'Visit the Facebook Store',
    href: '#',
  },
  {
    icon: '📞',
    title: 'Reach Us Directly',
    desc: 'Our B2B sales team is standing by Monday–Friday, 9am–6pm.',
    link: 'Contact',
    href: '/contact',
  },
];

// ── Reusable Product Card ────────────────────
function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <div className={styles.card__img_wrap}>
        <div className={styles.card__img_placeholder}>
          <span>📦</span>
        </div>
        {product.tag && (
          <span className={styles.card__tag}>{product.tag}</span>
        )}
        <div className={styles.card__overlay}>
          <button className={styles.card__wish} aria-label="Add to wishlist">♡</button>
        </div>
      </div>
      <div className={styles.card__body}>
        <p className={styles.card__name}>{product.name}</p>
        <div className={styles.card__footer}>
          <span className={styles.card__price}>{product.price}</span>
          <button className={styles.card__add} aria-label="Add to cart">+</button>
        </div>
      </div>
    </article>
  );
}

// ── Deal Card ────────────────────────────────
function DealCard({ deal }) {
  return (
    <article className={styles.deal_card}>
      <div className={styles.deal_card__img}>
        <span>🛒</span>
        <span className={styles.deal_card__tag}>{deal.tag}</span>
      </div>
      <div className={styles.deal_card__body}>
        <p className={styles.deal_card__name}>{deal.name}</p>
        <div className={styles.deal_card__prices}>
          <span className={styles.deal_card__original}>{deal.originalPrice}</span>
          <span className={styles.deal_card__sale}>{deal.salePrice}</span>
        </div>
        <button className={`btn-outline ${styles.deal_card__btn}`}>
          Shop Now <span className={styles.arrow_icon}>→</span>
        </button>
      </div>
    </article>
  );
}

// ── Main Page ────────────────────────────────
export default function Home() {
  return (
    <main className={styles.home}>

      {/* ════ HERO ════════════════════════════ */}
      <section className={styles.hero}>
        {/* Watermark */}
        <p className={styles.hero__watermark} aria-hidden="true">
          Good Quality Products
        </p>

        <div className={`container ${styles.hero__inner}`}>
          {/* Left: copy */}
          <div className={styles.hero__copy}>
            <h1 className={styles.hero__title}>
              Compostable<br />Paper Cups
            </h1>
            <p className={styles.hero__sub}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <Link href="/shop" className={`btn-outline ${styles.hero__cta}`}>
              Shop New <span className={styles.arrow_icon}>→</span>
            </Link>

            {/* Rotating badge */}
            <div className={styles.hero__badge} aria-label="Good Quality Products">
              <span className={styles.hero__badge_text}>GOOD QUALITY PRODUCTS ✦</span>
            </div>
          </div>

          {/* Right: product image placeholder */}
          <div className={styles.hero__visual}>
            <div className={styles.hero__product_img}>
             <img src={image('hero-img.png')} alt='hero-img'/>
            </div>
            <div className={styles.hero__shadow} aria-hidden="true" />
          </div>
        </div>

        {/* Brown accent block */}
        {/* <div className={styles.hero__accent} aria-hidden="true" /> */}
      </section>

      {/* ════ CATEGORIES ══════════════════════ */}
      <section className={`section ${styles.categories}`}>
        <div className="container">
          <h2 className={styles.section_title}>Explore Our Categories</h2>

          <nav className={styles.category_tabs} aria-label="Product categories">
            {categories.map((cat) => (
              <button key={cat.id} className={styles.category_tab}>
                <span className={styles.category_tab__icon}>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </nav>

          {/* Featured grid */}
          <div className={styles.product_grid}>
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className={styles.center_btn}>
            <Link href="/shop" className="btn-outline">
              View All <span className={styles.arrow_icon}>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ════ TOP SELLING ═════════════════════ */}
      <section className={`section ${styles.top_selling}`}>
        <div className="container">
          <div className={styles.section_header}>
            <h2 className={styles.section_title}>Top Selling Items</h2>
            <Link href="/shop" className="btn-outline">
              View All <span className={styles.arrow_icon}>→</span>
            </Link>
          </div>

          <div className={styles.product_grid}>
            {topSellingProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ════ BEST DEALS ══════════════════════ */}
      <section className={`section ${styles.deals}`}>
        <div className="container">
          {/* Carousel nav */}
          <div className={styles.deals__nav}>
            <button className={styles.carousel_btn} aria-label="Previous">←</button>
            <div className={styles.carousel_dots}>
              <span className={`${styles.dot} ${styles['dot--active']}`} />
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <button className={`${styles.carousel_btn} ${styles['carousel_btn--active']}`} aria-label="Next">→</button>
          </div>

          <div className={styles.deals__center}>
            <h2 className={styles.section_title}>Best Deals</h2>
            <p className={styles.section_sub}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          <div className={styles.deals__grid}>
            {deals.map((d) => (
              <DealCard key={d.id} deal={d} />
            ))}
          </div>
        </div>
      </section>

      {/* ════ TOP BRANDS ══════════════════════ */}
      <section className={`section ${styles.brands}`}>
        <div className="container">
          <div className={styles.brands__intro}>
            <div>
              <h2 className={styles.section_title}>Top Brands</h2>
              <p className={styles.section_sub}>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
            </div>
            <div className={styles.brands__divider} />
          </div>

          <div className={styles.brands__grid}>
            {brands.map((brand) => (
              <div key={brand.id} className={styles.brand_logo}>
                <span className={styles.brand_logo__icon}>{brand.logo}</span>
                <span className={styles.brand_logo__name}>{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ JOIN B2B ════════════════════════ */}
      <section className={`section ${styles.b2b}`}>
        <div className="container">
          <h2 className={`${styles.section_title} ${styles.b2b__title}`}>
            Join Us — B2B Deals
          </h2>
          <div className={styles.b2b__divider_top} />

          <div className={styles.b2b__grid}>
            {b2bFeatures.map((f) => (
              <div key={f.icon} className={styles.b2b__card}>
                <div className={styles.b2b__icon}>{f.icon}</div>
                <div className={styles.b2b__card_body}>
                  <h3 className={styles.b2b__card_title}>{f.title}</h3>
                  <p className={styles.b2b__card_desc}>{f.desc}</p>
                </div>
                <Link href={f.href} className={styles.b2b__link}>
                  {f.link} →
                </Link>
              </div>
            ))}
          </div>

          <div className={styles.b2b__divider_bottom} />
        </div>
      </section>

    </main>
  );
}
