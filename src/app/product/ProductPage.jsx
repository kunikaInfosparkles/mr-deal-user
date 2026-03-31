'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './product.module.scss';

const product = {
  id: 1,
  name: 'Compostable Paper Cup 8oz',
  category: 'Paper Cups',
  price: 12.99,
  originalPrice: 17.99,
  rating: 4.5,
  reviews: 128,
  sku: 'MRD-CUP-8OZ',
  tag: 'New',
  description:
    'These 8oz compostable paper cups are made from certified sustainably sourced materials. Fully compostable within 90 days in industrial compost facilities. Perfect for hot and cold beverages, events, offices, and food service businesses.',
  features: [
    'Made from FSC-certified paperboard',
    'PLA-lined for leak resistance',
    'Compostable within 90 days',
    'Suitable for hot & cold drinks',
    'Available in bulk packs',
    'BPA-free and food safe',
  ],
  variants: {
    sizes: ['8oz', '12oz', '16oz'],
    packs:  ['Pack of 50', 'Pack of 100', 'Pack of 200', 'Pack of 500'],
  },
  images: ['📦', '☕', '🌿', '♻️'],
};

const relatedProducts = [
  { id: 2, name: 'Eco Coffee Cup 12oz',        price: 11.49, tag: null  },
  { id: 3, name: 'Bamboo Lid 12oz',             price:  5.49, tag: null  },
  { id: 4, name: 'Sugarcane Bagasse Plates x30',price:  7.99, tag: 'Hot' },
  { id: 5, name: 'Bamboo Cutlery Kit',           price: 14.99, tag: 'Sale'},
];

function Stars({ rating }) {
  return (
    <span className={styles.stars}>
      {[1,2,3,4,5].map((n) => (
        <span key={n} className={n <= Math.round(rating) ? styles['star--filled'] : styles.star}>★</span>
      ))}
    </span>
  );
}

export default function ProductPage() {
  const [activeImg,  setActiveImg]  = useState(0);
  const [activeSize, setActiveSize] = useState(product.variants.sizes[0]);
  const [activePack, setActivePack] = useState(product.variants.packs[0]);
  const [qty,        setQty]        = useState(1);
  const [activeTab,  setActiveTab]  = useState('description');

  return (
    <main className={styles.product_page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className="container">
          <nav>
            <Link href="/">Home</Link>
            <span> / </span>
            <Link href="/shop">Shop</Link>
            <span> / </span>
            <span>{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container">
        {/* ── Main Product Block ── */}
        <div className={styles.product}>

          {/* Gallery */}
          <div className={styles.gallery}>
            <div className={styles.gallery__thumbnails}>
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`${styles.thumb} ${activeImg === i ? styles['thumb--active'] : ''}`}
                  onClick={() => setActiveImg(i)}
                  aria-label={`View image ${i + 1}`}
                >
                  {img}
                </button>
              ))}
            </div>
            <div className={styles.gallery__main}>
              <span className={styles.gallery__icon}>{product.images[activeImg]}</span>
              {product.tag && <span className={styles.gallery__tag}>{product.tag}</span>}
            </div>
          </div>

          {/* Info */}
          <div className={styles.info}>
            <p className={styles.info__cat}>{product.category}</p>
            <h1 className={styles.info__name}>{product.name}</h1>

            <div className={styles.info__meta}>
              <Stars rating={product.rating} />
              <span className={styles.info__reviews}>{product.reviews} reviews</span>
              <span className={styles.info__sku}>SKU: {product.sku}</span>
            </div>

            <div className={styles.info__prices}>
              <span className={styles.info__price}>${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className={styles.info__original}>${product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            <p className={styles.info__desc}>{product.description}</p>

            {/* Size */}
            <div className={styles.option_group}>
              <p className={styles.option_group__label}>Size</p>
              <div className={styles.option_group__choices}>
                {product.variants.sizes.map((s) => (
                  <button
                    key={s}
                    className={`${styles.option_btn} ${activeSize === s ? styles['option_btn--active'] : ''}`}
                    onClick={() => setActiveSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Pack */}
            <div className={styles.option_group}>
              <p className={styles.option_group__label}>Pack Size</p>
              <div className={styles.option_group__choices}>
                {product.variants.packs.map((p) => (
                  <button
                    key={p}
                    className={`${styles.option_btn} ${activePack === p ? styles['option_btn--active'] : ''}`}
                    onClick={() => setActivePack(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + CTA */}
            <div className={styles.actions}>
              <div className={styles.qty}>
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)}>+</button>
              </div>
              <button className={styles.btn_cart}>Add to Cart</button>
              <button className={styles.btn_wish} aria-label="Add to wishlist">♡</button>
            </div>

            {/* Badges */}
            <div className={styles.badges}>
              <span>🌱 100% Compostable</span>
              <span>🚚 Free Shipping over $50</span>
              <span>↩ Easy Returns</span>
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className={styles.tabs}>
          <div className={styles.tabs__nav}>
            {['description', 'features', 'reviews'].map((tab) => (
              <button
                key={tab}
                className={`${styles.tab_btn} ${activeTab === tab ? styles['tab_btn--active'] : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className={styles.tabs__content}>
            {activeTab === 'description' && (
              <p className={styles.tab_text}>{product.description}</p>
            )}
            {activeTab === 'features' && (
              <ul className={styles.feature_list}>
                {product.features.map((f) => (
                  <li key={f}><span>✓</span> {f}</li>
                ))}
              </ul>
            )}
            {activeTab === 'reviews' && (
              <div className={styles.reviews_placeholder}>
                <Stars rating={product.rating} />
                <p>{product.reviews} customer reviews — detailed review component coming soon.</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Related Products ── */}
        <div className={styles.related}>
          <h2 className={styles.related__title}>You May Also Like</h2>
          <div className={styles.related__grid}>
            {relatedProducts.map((p) => (
              <article key={p.id} className={styles.rel_card}>
                <div className={styles.rel_card__img}>
                  <span>📦</span>
                  {p.tag && <span className={styles.rel_card__tag}>{p.tag}</span>}
                </div>
                <div className={styles.rel_card__body}>
                  <Link href={`/product/${p.id}`} className={styles.rel_card__name}>{p.name}</Link>
                  <span className={styles.rel_card__price}>${p.price.toFixed(2)}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
