'use client';

import { useState } from 'react';
import Link from 'next/link';
import AccountLayout from '../../../components/AccountLayout/AccountLayout';
import styles from './orders.module.scss';

const STATUS_COLORS = {
  Shipped:    { bg: 'rgba(52,200,89,0.2)',  text: '#34C859' },
  Delivered:  { bg: 'rgba(52,200,89,0.2)',  text: '#34C859' },
  Processing: { bg: 'rgba(255,149,0,0.2)',  text: '#FF9500' },
  Cancelled:  { bg: 'rgba(255,56,64,0.2)',  text: '#FF3840' },
  Pending:    { bg: 'rgba(90,90,90,0.15)',  text: '#5A5A5A' },
};

const orders = [
  { id: 1, orderId: '#123456', date: '12 - 02 - 2026', status: 'Shipped',    payment: 'Debit Card', total: '$64' },
  { id: 2, orderId: '#123457', date: '18 - 02 - 2026', status: 'Delivered',  payment: 'Debit Card', total: '$38' },
  { id: 3, orderId: '#123458', date: '22 - 02 - 2026', status: 'Processing', payment: 'Credit Card', total: '$120' },
  { id: 4, orderId: '#123459', date: '01 - 03 - 2026', status: 'Shipped',    payment: 'Debit Card', total: '$55' },
  { id: 5, orderId: '#123460', date: '05 - 03 - 2026', status: 'Pending',    payment: 'Cash',       total: '$29' },
  { id: 6, orderId: '#123461', date: '10 - 03 - 2026', status: 'Cancelled',  payment: 'Credit Card', total: '$74' },
];

export default function MyOrdersPage() {
  const [search,    setSearch]    = useState('');
  const [status,    setStatus]    = useState('');
  const [fromDate,  setFromDate]  = useState('');
  const [toDate,    setToDate]    = useState('');

  const filtered = orders.filter((o) => {
    const matchSearch = search === '' || o.orderId.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === '' || o.status === status;
    return matchSearch && matchStatus;
  });

  return (
    <AccountLayout breadcrumb="My Orders" title="My Orders">
      <div className={styles.orders}>

        {/* ── Filter Bar — exact Figma layout ── */}
        <div className={styles.filter_bar}>
          {/* Search */}
          <div className={styles.filter_search}>
            <span className={styles.filter_search__icon}>🔍</span>
            <input
              type="text"
              placeholder="Search products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.filter_search__input}
            />
          </div>

          {/* Status dropdown */}
          <select
            className={styles.filter_select}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Status</option>
            {Object.keys(STATUS_COLORS).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* From date */}
          <div className={styles.filter_select}>
            <input
              type="date"
              className={styles.filter_date}
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              placeholder="From date"
            />
          </div>

          {/* To date */}
          <div className={styles.filter_select}>
            <input
              type="date"
              className={styles.filter_date}
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              placeholder="To date"
            />
          </div>

          {/* Find button — $color-primary bg, white text, Figma spec */}
          <button className={styles.find_btn} onClick={() => {}}>Find</button>
        </div>

        {/* ── Table ── */}
        <div className={styles.table_wrap}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.table__head}>
                <th>No.</th>
                <th>Order ID</th>
                <th>Order Date</th>
                <th>Status</th>
                <th>Payment Method</th>
                <th>Total Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((order, idx) => {
                const badge = STATUS_COLORS[order.status] || STATUS_COLORS.Pending;
                return (
                  <tr key={order.id} className={`${styles.table__row} ${idx % 2 === 1 ? styles['table__row--alt'] : ''}`}>
                    <td className={styles.td}>{String(idx + 1).padStart(2, '0')}</td>
                    <td className={styles.td}>{order.orderId}</td>
                    <td className={styles.td}>{order.date}</td>
                    <td className={styles.td}>
                      <span
                        className={styles.badge}
                        style={{ background: badge.bg, color: badge.text }}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className={styles.td}>{order.payment}</td>
                    <td className={`${styles.td} ${styles.td__amount}`}>{order.total}</td>
                    <td className={styles.td}>
                      <Link href={`/account/orders/${order.id}`} className={styles.action_btn} aria-label="View order">
                        👁
                      </Link>
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={7} className={styles.empty_row}>No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AccountLayout>
  );
}
