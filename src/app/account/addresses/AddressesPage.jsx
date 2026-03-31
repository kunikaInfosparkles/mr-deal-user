'use client';

import { useState } from 'react';
import AccountLayout from '../../../components/AccountLayout/AccountLayout';
import styles from './addresses.module.scss';

const initialAddresses = [
  {
    id: 1,
    label: 'Home',
    name:  'Ahmed Al-Rashid',
    line1: '123 Eco Street, Apt 4B',
    line2: 'Green City, Earth 00100',
    phone: '+1 800 000 0000',
    isDefault: true,
  },
  {
    id: 2,
    label: 'Office',
    name:  'Ahmed Al-Rashid',
    line1: '456 Business Ave, Floor 3',
    line2: 'Commerce Town, Earth 00200',
    phone: '+1 800 000 0001',
    isDefault: false,
  },
];

function AddressCard({ address, onDelete, onSetDefault }) {
  return (
    <div className={styles.card}>
      {/* Delete icon - Figma: pink/salmon bg square button top-left */}
      <div className={styles.card__top}>
        <div className={styles.card__delete_wrap}>
          <button
            className={styles.card__delete}
            onClick={() => onDelete(address.id)}
            aria-label="Delete address"
          >
            🗑
          </button>
        </div>

        <div className={styles.card__body}>
          <div className={styles.card__info}>
            <p className={styles.card__label}>{address.label}</p>
            <p className={styles.card__name}>{address.name}</p>
            <p className={styles.card__line}>{address.line1}</p>
            <p className={styles.card__line}>{address.line2}</p>
            <p className={styles.card__line}>{address.phone}</p>
          </div>

          <div className={styles.card__actions}>
            {address.isDefault ? (
              <span className={styles.default_badge}>✓ Default Address</span>
            ) : (
              <button className={styles.set_default_btn} onClick={() => onSetDefault(address.id)}>
                Set as Default
              </button>
            )}
            <button className={styles.edit_btn}>Edit Address</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MyAddressesPage() {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [showForm,  setShowForm]  = useState(false);

  const handleDelete = (id) => setAddresses((prev) => prev.filter((a) => a.id !== id));
  const handleSetDefault = (id) =>
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );

  return (
    <AccountLayout breadcrumb="My Addresses" title="My Addresses">
      <div className={styles.addresses}>

        {/* Add button */}
        <div className={styles.toolbar}>
          <button className={styles.add_btn} onClick={() => setShowForm(!showForm)}>
            + Add New Address
          </button>
        </div>

        {/* Add form */}
        {showForm && (
          <div className={styles.add_form}>
            <h3 className={styles.add_form__title}>New Address</h3>
            <div className={styles.form_grid}>
              {[
                { id: 'label',  label: 'Label (e.g. Home)', type: 'text'  },
                { id: 'name',   label: 'Full Name',          type: 'text'  },
                { id: 'line1',  label: 'Address Line 1',     type: 'text'  },
                { id: 'line2',  label: 'Address Line 2',     type: 'text'  },
                { id: 'phone',  label: 'Phone Number',       type: 'tel'   },
              ].map((f) => (
                <div key={f.id} className={styles.field}>
                  <label htmlFor={f.id} className={styles.field__label}>{f.label}</label>
                  <input id={f.id} type={f.type} className={styles.field__input} placeholder={f.label} />
                </div>
              ))}
            </div>
            <div className={styles.form_actions}>
              <button className={styles.add_btn} onClick={() => setShowForm(false)}>Save Address</button>
              <button className={styles.cancel_btn} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Address cards */}
        <div className={styles.cards}>
          {addresses.length > 0 ? (
            addresses.map((addr) => (
              <AddressCard
                key={addr.id}
                address={addr}
                onDelete={handleDelete}
                onSetDefault={handleSetDefault}
              />
            ))
          ) : (
            <div className={styles.empty}>
              <span>📍</span>
              <p>No saved addresses yet.</p>
            </div>
          )}
        </div>
      </div>
    </AccountLayout>
  );
}
