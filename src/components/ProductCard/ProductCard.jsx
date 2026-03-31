'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './ProductCard.module.scss';
import { HeartIcon } from '../icon/icon';

/**
 * ProductCard — reusable component
 *
 * Props:
 *  id            {number|string}  — product id, used for href
 *  image         {string}         — img src (optional; falls back to placeholder)
 *  imageAlt      {string}         — img alt text
 *  category      {string}         — e.g. "Cleaning"
 *  name          {string}         — product title (up to 2 lines)
 *  description   {string}         — short single-line description
 *  originalPrice {number|null}    — e.g. 20.00  (shown struck-through when present)
 *  price         {number}         — current / sale price e.g. 15.00
 *  currency      {string}         — symbol e.g. "€" or "$"
 *  onAddToCart   {function}       — callback when "Add to Cart" clicked
 *  className     {string}         — optional extra class on the root element
 */
export default function ProductCard({
  id,
  image        = null,
  imageAlt     = '',
  category     = '',
  name         = '',
  description  = '',
  originalPrice = null,
  price        = 0,
  currency     = '€',
  onAddToCart  = () => {},
  className    = '',
}) {
  const [wishlisted, setWishlisted] = useState(false);

  const handleWishlist = (e) => {
    e.preventDefault();
    setWishlisted((prev) => !prev);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    onAddToCart({ id, name, price, currency });
  };

  return (
    <article className={`${styles.card} ${className}`}>
      {/* ── Image Block ── */}
      <Link href={`/product/${id}`} className={styles.card__img_link} tabIndex={-1}>
        <div className={styles.card__img_wrap}>
          {image ? (
            <img
              src={image}
              alt={imageAlt || name}
              className={styles.card__img}
              loading="lazy"
              draggable={false}
            />
          ) : (
            <div className={styles.card__img_placeholder} aria-hidden="true">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="64" height="64" rx="2" fill="#F0EBE3"/>
                <path d="M20 44 L28 32 L34 40 L40 30 L48 44H20Z" fill="#D4C4B0"/>
                <circle cx="26" cy="26" r="5" fill="#D4C4B0"/>
              </svg>
            </div>
          )}

          {/* Wishlist button — top right */}
          <button
            className={`${styles.card__wish} ${wishlisted ? styles['card__wish--active'] : ''}`}
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            type="button"
          >
            {wishlisted ? (
              /* Filled heart */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            ) : (
              /* Outline heart */
             <HeartIcon/>
            )}
          </button>
        </div>
      </Link>

      {/* ── Info Block ── */}
      <div className={styles.card__body}>
        {/* Category */}
        {category && (
          <p className={styles.card__category}>{category}</p>
        )}

        {/* Name */}
        <Link href={`/product/${id}`} className={styles.card__name_link}>
          <h3 className={styles.card__name}>{name}</h3>
        </Link>

        {/* Short description */}
        {description && (
          <p className={styles.card__desc}>{description}</p>
        )}

        {/* Pricing + CTA row */}
        <div className={styles.card__footer}>
          {/* Prices */}
          <div className={styles.card__prices}>
            {originalPrice != null && (
              <span className={styles.card__original}>
                {currency}{Number(originalPrice).toFixed(2)}
              </span>
            )}
            <span className={styles.card__price}>
              {currency}{Number(price).toFixed(2)}
            </span>
          </div>

          {/* Add to Cart */}
          <button
            className={styles.card__cta}
            onClick={handleAddToCart}
            type="button"
            aria-label={`Add ${name} to cart`}
          >
            <span className={styles.card__cta_text}>Add to Cart</span>
            <span className={styles.card__cta_icon} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
