'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './shop.module.scss';

// ── Data ──────────────────────────────────────
const categories = [
  'All Products',
  'Paper Cups',
  'Plates & Bowls',
  'Cutlery',
  'Bags & Pouches',
  'Straws',
  'Food Containers',
  'Wraps & Films',
];

const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest', 'Best Selling'];

const allProducts = [
  { id: 1,  name: 'Compostable Paper Cup 8oz',    price: 12.99, category: 'Paper Cups',     tag: 'New',  rating: 4.5, reviews: 128 },
  { id: 2,  name: 'Biodegradable Bowl Set x25',   price: 18.50, category: 'Plates & Bowls', tag: 'Hot',  rating: 4.8, reviews: 96  },
  { id: 3,  name: 'Recycled Paper Plates x50',    price:  9.99, category: 'Plates & Bowls', tag: null,   rating: 4.2, reviews: 74  },
  { id: 4,  name: 'Bamboo Cutlery Kit',            price: 14.99, category: 'Cutlery',        tag: 'Sale', rating: 4.6, reviews: 210 },
  { id: 5,  name: 'Eco Coffee Cup 12oz',           price: 11.49, category: 'Paper Cups',     tag: null,   rating: 4.3, reviews: 55  },
  { id: 6,  name: 'Sugarcane Bagasse Plates x30', price:  7.99, category: 'Plates & Bowls', tag: 'Hot',  rating: 4.7, reviews: 183 },
  { id: 7,  name: 'Kraft Paper Bags x20',          price:  6.99, category: 'Bags & Pouches', tag: null,   rating: 4.1, reviews: 42  },
  { id: 8,  name: 'PLA Drinking Straws x100',      price:  4.99, category: 'Straws',         tag: 'Sale', rating: 4.4, reviews: 99  },
  { id: 9,  name: 'Corn Starch Cutlery x50',       price:  8.99, category: 'Cutlery',        tag: null,   rating: 4.0, reviews: 37  },
  { id: 10, name: 'Recycled Napkins x100',         price:  3.99, category: 'Plates & Bowls', tag: null,   rating: 4.2, reviews: 61  },
  { id: 11, name: 'Bamboo Lid 12oz',               price:  5.49, category: 'Paper Cups',     tag: null,   rating: 4.3, reviews: 28  },
  { id: 12, name: 'Wood Stirrers x200',            price:  2.99, category: 'Cutlery',        tag: null,   rating: 4.5, reviews: 150 },
];

const priceRanges = [
  { label: 'Under $5',   min: 0,  max: 5   },
  { label: '$5 – $10',   min: 5,  max: 10  },
  { label: '$10 – $20',  min: 10, max: 20  },
  { label: 'Over $20',   min: 20, max: 999 },
];

// ── Star Rating ───────────────────────────────
function Stars({ rating }) {
  return (
    <span className={styles.stars} aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= Math.round(rating) ? styles['star--filled'] : styles.star}>★</span>
      ))}
    </span>
  );
}

// ── Product Card ──────────────────────────────
function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <div className={styles.card__img}>
        <span>📦</span>
        {product.tag && <span className={styles.card__tag}>{product.tag}</span>}
        <div className={styles.card__actions}>
          <button aria-label="Wishlist">♡</button>
          <button aria-label="Quick view">👁</button>
        </div>
      </div>
      <div className={styles.card__body}>
        <p className={styles.card__cat}>{product.category}</p>
        <Link href={`/product/${product.id}`} className={styles.card__name}>{product.name}</Link>
        <div className={styles.card__meta}>
          <Stars rating={product.rating} />
          <span className={styles.card__reviews}>({product.reviews})</span>
        </div>
        <div className={styles.card__footer}>
          <span className={styles.card__price}>${product.price.toFixed(2)}</span>
          <button className={styles.card__add}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}

// ── Page ──────────────────────────────────────
export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [activePriceRange, setActivePriceRange] = useState(null);
  const [sortBy, setSortBy] = useState('Featured');
  const [viewMode, setViewMode] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = allProducts.filter((p) => {
    const catMatch = activeCategory === 'All Products' || p.category === activeCategory;
    const priceMatch = !activePriceRange || (p.price >= activePriceRange.min && p.price < activePriceRange.max);
    return catMatch && priceMatch;
  });

  return (
    <main className={styles.shop}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className="container">
          <nav aria-label="breadcrumb">
            <Link href="/">Home</Link>
            <span> / </span>
            <span>Shop</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>

          {/* ── Sidebar ── */}
          <aside className={`${styles.sidebar} ${filtersOpen ? styles['sidebar--open'] : ''}`}>
            <div className={styles.sidebar__header}>
              <h2 className={styles.sidebar__title}>Filters</h2>
              <button
                className={styles.sidebar__close}
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >✕</button>
            </div>

            {/* Categories */}
            <div className={styles.filter_group}>
              <h3 className={styles.filter_group__title}>Categories</h3>
              <ul className={styles.filter_list}>
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      className={`${styles.filter_item} ${activeCategory === cat ? styles['filter_item--active'] : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                      <span className={styles.filter_item__count}>
                        {cat === 'All Products'
                          ? allProducts.length
                          : allProducts.filter((p) => p.category === cat).length}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price */}
            <div className={styles.filter_group}>
              <h3 className={styles.filter_group__title}>Price Range</h3>
              <ul className={styles.filter_list}>
                {priceRanges.map((range) => (
                  <li key={range.label}>
                    <button
                      className={`${styles.filter_item} ${activePriceRange?.label === range.label ? styles['filter_item--active'] : ''}`}
                      onClick={() =>
                        setActivePriceRange(activePriceRange?.label === range.label ? null : range)
                      }
                    >
                      {range.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Clear */}
            <button
              className={styles.clear_btn}
              onClick={() => { setActiveCategory('All Products'); setActivePriceRange(null); }}
            >
              Clear All Filters
            </button>
          </aside>

          {/* ── Main content ── */}
          <section className={styles.content}>
            {/* Toolbar */}
            <div className={styles.toolbar}>
              <div className={styles.toolbar__left}>
                <button
                  className={styles.filter_toggle}
                  onClick={() => setFiltersOpen(true)}
                >
                  ☰ Filters
                </button>
                <p className={styles.result_count}>
                  Showing <strong>{filtered.length}</strong> results
                </p>
              </div>
              <div className={styles.toolbar__right}>
                <label className={styles.sort_label} htmlFor="sort">Sort by:</label>
                <select
                  id="sort"
                  className={styles.sort_select}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {sortOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
                <div className={styles.view_toggle}>
                  <button
                    className={viewMode === 'grid' ? styles['view_btn--active'] : styles.view_btn}
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                  >⊞</button>
                  <button
                    className={viewMode === 'list' ? styles['view_btn--active'] : styles.view_btn}
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                  >≡</button>
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className={`${styles.product_grid} ${viewMode === 'list' ? styles['product_grid--list'] : ''}`}>
              {filtered.length > 0
                ? filtered.map((p) => <ProductCard key={p.id} product={p} />)
                : (
                  <div className={styles.empty}>
                    <span>🌿</span>
                    <p>No products match your filters.</p>
                    <button onClick={() => { setActiveCategory('All Products'); setActivePriceRange(null); }}>
                      Clear Filters
                    </button>
                  </div>
                )}
            </div>

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className={styles.pagination}>
                <button className={styles.page_btn} disabled>← Prev</button>
                {[1, 2, 3].map((n) => (
                  <button key={n} className={`${styles.page_btn} ${n === 1 ? styles['page_btn--active'] : ''}`}>{n}</button>
                ))}
                <button className={styles.page_btn}>Next →</button>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Overlay for mobile filters */}
      {filtersOpen && (
        <div className={styles.overlay} onClick={() => setFiltersOpen(false)} />
      )}
    </main>
  );
}
