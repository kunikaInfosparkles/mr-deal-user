'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './cart.module.scss';

const initialItems = [
  { id: 1, name: 'Compostable Paper Cup 8oz',  variant: '8oz / Pack of 100', price: 12.99, qty: 2 },
  { id: 2, name: 'Bamboo Cutlery Kit',          variant: 'Standard',          price: 14.99, qty: 1 },
  { id: 3, name: 'Kraft Paper Bags x20',        variant: 'Medium',            price:  6.99, qty: 3 },
];

export default function CartPage() {
  const [items, setItems] = useState(initialItems);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const updateQty = (id, delta) =>
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );

  const removeItem = (id) => setItems((prev) => prev.filter((item) => item.id !== id));

  const subtotal  = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount  = couponApplied ? subtotal * 0.1 : 0;
  const shipping  = subtotal > 50 ? 0 : 5.99;
  const total     = subtotal - discount + shipping;

  return (
    <main className={styles.cart_page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className="container">
          <nav>
            <Link href="/">Home</Link>
            <span> / </span>
            <span>Shopping Cart</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <h1 className={styles.page_title}>Shopping Cart</h1>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span>🛒</span>
            <p>Your cart is empty</p>
            <Link href="/shop" className="btn-outline">Continue Shopping →</Link>
          </div>
        ) : (
          <div className={styles.layout}>
            {/* ── Cart Items ── */}
            <div className={styles.items_col}>
              {/* Table header */}
              <div className={styles.items_header}>
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
              </div>

              {/* Items */}
              {items.map((item) => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.item__product}>
                    <div className={styles.item__img}>📦</div>
                    <div className={styles.item__details}>
                      <Link href={`/product/${item.id}`} className={styles.item__name}>{item.name}</Link>
                      <p className={styles.item__variant}>{item.variant}</p>
                    </div>
                  </div>
                  <span className={styles.item__price}>${item.price.toFixed(2)}</span>
                  <div className={styles.item__qty}>
                    <button onClick={() => updateQty(item.id, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, +1)}>+</button>
                  </div>
                  <div className={styles.item__total}>
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                    <button
                      className={styles.item__remove}
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item"
                    >✕</button>
                  </div>
                </div>
              ))}

              {/* Coupon */}
              <div className={styles.coupon}>
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className={styles.coupon__input}
                />
                <button
                  className={styles.coupon__btn}
                  onClick={() => { if (coupon === 'DEAL10') setCouponApplied(true); }}
                >
                  Apply Coupon
                </button>
                {couponApplied && (
                  <span className={styles.coupon__success}>✓ 10% discount applied!</span>
                )}
              </div>

              <div className={styles.cart_actions}>
                <Link href="/shop" className="btn-outline">← Continue Shopping</Link>
              </div>
            </div>

            {/* ── Order Summary ── */}
            <aside className={styles.summary}>
              <h2 className={styles.summary__title}>Order Summary</h2>

              <div className={styles.summary__lines}>
                <div className={styles.summary__line}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {couponApplied && (
                  <div className={`${styles.summary__line} ${styles['summary__line--discount']}`}>
                    <span>Discount (10%)</span>
                    <span>−${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className={styles.summary__line}>
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className={styles.summary__free_note}>
                    Add ${(50 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>

              <div className={styles.summary__total}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <Link href="/checkout" className={styles.checkout_btn}>
                Proceed to Checkout →
              </Link>

              <div className={styles.payment_icons}>
                <span>💳</span><span>💳</span><span>💳</span><span>💳</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
