'use client';

import { useState } from 'react';
import Link from 'next/link';
import AccountLayout from '../../../components/AccountLayout/AccountLayout';
import styles from './wishlist.module.scss';

const initialWishlist = [
  { id: 1, name: 'Compostable Paper Cup 8oz',    price: 12.99, category: 'Paper Cups',     inStock: true  },
  { id: 2, name: 'Bamboo Cutlery Kit',            price: 14.99, category: 'Cutlery',        inStock: true  },
  { id: 3, name: 'Biodegradable Bowl Set x25',   price: 18.50, category: 'Plates & Bowls', inStock: false },
  { id: 4, name: 'PLA Drinking Straws x100',      price:  4.99, category: 'Straws',         inStock: true  },
  { id: 5, name: 'Kraft Paper Bags x20',          price:  6.99, category: 'Bags & Pouches', inStock: true  },
  { id: 6, name: 'Sugarcane Bagasse Plates x30', price:  7.99, category: 'Plates & Bowls', inStock: false },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const remove = (id) => setWishlist((prev) => prev.filter((item) => item.id !== id));

  return (
    <AccountLayout breadcrumb="My Wishlist" title="My Wishlist">
      <div className={styles.wishlist}>
        {wishlist.length > 0 ? (
          <>
            {/* Header row */}
            <div className={styles.header_row}>
              <span>Product</span>
              <span>Price</span>
              <span>Status</span>
              <span>Action</span>
            </div>

            {/* Items */}
            {wishlist.map((item, idx) => (
              <div
                key={item.id}
                className={`${styles.item} ${idx % 2 === 1 ? styles['item--alt'] : ''}`}
              >
                {/* Product */}
                <div className={styles.item__product}>
                  <div className={styles.item__img}>📦</div>
                  <div className={styles.item__details}>
                    <p className={styles.item__cat}>{item.category}</p>
                    <Link href={`/product/${item.id}`} className={styles.item__name}>{item.name}</Link>
                  </div>
                </div>

                {/* Price */}
                <span className={styles.item__price}>${item.price.toFixed(2)}</span>

                {/* Stock */}
                <span className={`${styles.stock} ${item.inStock ? styles['stock--in'] : styles['stock--out']}`}>
                  {item.inStock ? '✓ In Stock' : '✗ Out of Stock'}
                </span>

                {/* Actions */}
                <div className={styles.item__actions}>
                  {item.inStock && (
                    <button className={styles.cart_btn}>Add to Cart</button>
                  )}
                  <button className={styles.remove_btn} onClick={() => remove(item.id)} aria-label="Remove">✕</button>
                </div>
              </div>
            ))}
          </>
        ) : (
          <div className={styles.empty}>
            <span>♡</span>
            <p>Your wishlist is empty.</p>
            <Link href="/shop" className="btn-outline">Start Shopping →</Link>
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
