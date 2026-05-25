"use client";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, total } =
    useCartStore();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ customerName: "", email: "" });
  const router = useRouter();

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);

    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: form.customerName,
        email: form.email,
        total: total(),
        items: items.map((i) => ({
          productId: i.id,
          quantity: i.quantity,
          price: i.price,
        })),
      }),
    });

    clearCart();
    router.push("/order-success");
  }

  if (items.length === 0) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "var(--black)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: 32,
            color: "var(--white)",
            letterSpacing: ".1em",
          }}
        >
          Your cart is empty
        </div>
        <Link
          href="/products"
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: ".18em",
            textTransform: "uppercase",
            color: "var(--black)",
            background: "var(--gold)",
            padding: "14px 32px",
            textDecoration: "none",
          }}
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--black)",
        padding: "120px 40px 80px",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 400px",
          gap: 60,
        }}
      >
        {/* Cart Items */}
        <div>
          <h1
            style={{
              fontFamily: "var(--font-serif), Georgia, serif",
              fontSize: 40,
              fontWeight: 400,
              color: "var(--white)",
              letterSpacing: ".1em",
              marginBottom: 40,
            }}
          >
            Your Cart
          </h1>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: 24,
                  padding: "24px 0",
                  borderBottom: "1px solid #1e1e1e",
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 96,
                    background: "#1a1a1a",
                    flexShrink: 0,
                  }}
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-serif), Georgia, serif",
                      fontSize: 18,
                      color: "var(--white)",
                      marginBottom: 8,
                    }}
                  >
                    {item.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 14,
                      color: "var(--gold)",
                      marginBottom: 16,
                    }}
                  >
                    ৳ {item.price.toLocaleString()}
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 16 }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #2a2a2a",
                      }}
                    >
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        style={{
                          width: 32,
                          height: 32,
                          background: "none",
                          border: "none",
                          color: "var(--white)",
                          cursor: "pointer",
                          fontSize: 16,
                        }}
                      >
                        −
                      </button>
                      <span
                        style={{
                          width: 32,
                          textAlign: "center",
                          fontFamily: "var(--font-sans), sans-serif",
                          fontSize: 13,
                          color: "var(--white)",
                        }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        style={{
                          width: 32,
                          height: 32,
                          background: "none",
                          border: "none",
                          color: "var(--white)",
                          cursor: "pointer",
                          fontSize: 16,
                        }}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "rgba(255,255,255,.3)",
                        fontFamily: "var(--font-sans), sans-serif",
                        fontSize: 11,
                        letterSpacing: ".12em",
                        cursor: "pointer",
                        textTransform: "uppercase",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 16,
                    color: "var(--white)",
                    fontWeight: 600,
                  }}
                >
                  ৳ {(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Checkout Form */}
        <div>
          <div
            style={{
              background: "#141414",
              border: "1px solid #1e1e1e",
              padding: 32,
              position: "sticky",
              top: 100,
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                fontSize: 24,
                fontWeight: 400,
                color: "var(--white)",
                letterSpacing: ".1em",
                marginBottom: 32,
              }}
            >
              Order Summary
            </h2>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 13,
                color: "rgba(255,255,255,.5)",
              }}
            >
              <span>Subtotal</span>
              <span>৳ {total().toLocaleString()}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 24,
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 13,
                color: "rgba(255,255,255,.5)",
              }}
            >
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div
              style={{
                borderTop: "1px solid #2a2a2a",
                paddingTop: 24,
                marginBottom: 32,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "var(--font-serif), Georgia, serif",
                  fontSize: 22,
                  color: "var(--white)",
                }}
              >
                <span>Total</span>
                <span style={{ color: "var(--gold)" }}>
                  ৳ {total().toLocaleString()}
                </span>
              </div>
            </div>

            <form
              onSubmit={handleCheckout}
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              <div>
                <label
                  style={{
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.45)",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.customerName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, customerName: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    padding: "12px 16px",
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 13,
                    color: "var(--white)",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.45)",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    padding: "12px 16px",
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 13,
                    color: "var(--white)",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: "var(--gold)",
                  color: "var(--black)",
                  border: "none",
                  padding: "16px",
                  fontFamily: "var(--font-sans), sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  marginTop: 8,
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
