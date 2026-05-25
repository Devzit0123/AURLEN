"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import styles from "./Cartdrawer.module.css";

export default function CartDrawer() {
  const [open, setOpen] = useState(false);
  const { items, removeItem, updateQuantity, total } = useCartStore();

  // listen for custom open event
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-cart", handler);
    return () => window.removeEventListener("open-cart", handler);
  }, []);

  return (
    <>
      {/* Overlay */}
      <div
        className={`${styles.overlay} ${open ? styles.open : styles.closed}`}
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <div className={`${styles.drawer} ${open ? styles.open : styles.closed}`}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.headerTitle}>Your Cart</span>
          <button onClick={() => setOpen(false)} className={styles.closeButton}>
            ×
          </button>
        </div>

        {/* Items */}
        <div className={styles.itemsContainer}>
          {items.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={styles.emptyIcon}>🛍️</span>
              <p className={styles.emptyText}>Your cart is empty</p>
            </div>
          ) : (
            items.map((item: (typeof items)[0]) => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.cartItemImage}>
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={80}
                      height={96}
                      className={styles.cartItemImageTag}
                    />
                  ) : (
                    "🧥"
                  )}
                </div>
                <div className={styles.cartItemDetails}>
                  <div className={styles.cartItemName}>{item.name}</div>
                  <div className={styles.cartItemPrice}>
                    ৳ {(item.price * item.quantity).toLocaleString()}
                  </div>
                  <div className={styles.quantityControl}>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, Math.max(1, item.quantity - 1))
                      }
                      className={styles.quantityButton}
                    >
                      −
                    </button>
                    <span className={styles.quantity}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className={styles.quantityButton}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className={styles.removeButton}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalsRow}>
              <span className={styles.totalLabel}>Total</span>
              <span className={styles.totalAmount}>
                ৳ {total().toLocaleString()}
              </span>
            </div>
            <a href="/cart" className={styles.checkoutLink}>
              Proceed to Checkout
            </a>
          </div>
        )}
      </div>
    </>
  );
}
