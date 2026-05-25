import Link from "next/link";

export default function OrderSuccessPage() {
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
        textAlign: "center",
        padding: 40,
      }}
    >
      <div style={{ fontSize: 48 }}>✓</div>
      <h1
        style={{
          fontFamily: "var(--font-serif), Georgia, serif",
          fontSize: 40,
          fontWeight: 400,
          color: "var(--white)",
          letterSpacing: ".1em",
        }}
      >
        Order Placed
      </h1>
      <p
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: 14,
          color: "rgba(255,255,255,.5)",
          maxWidth: 400,
          lineHeight: 1.8,
        }}
      >
        Thank you for your order. We will contact you shortly to confirm
        delivery.
      </p>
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
          marginTop: 16,
        }}
      >
        Continue Shopping
      </Link>
    </div>
  );
}
