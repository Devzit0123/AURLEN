"use client";
export default function CtaBanner() {
  return (
    <section
      style={{ position: "relative", height: "520px", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, #0d0d0d 0%, #1a1208 60%, #0d1a20 100%)",
        }}
      />
      <img
        src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1400&q=80"
        alt="CTA"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.4,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          maxWidth: "600px",
        }}
      >
        <div
          style={{
            fontFamily: "var(--sans)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--gold)",
            marginBottom: "16px",
          }}
        >
          For those who believe in themselves
        </div>
        <h2
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(36px,5vw,60px)",
            fontWeight: 300,
            color: "var(--white)",
            lineHeight: 1.15,
            marginBottom: "10px",
          }}
        >
          Join the
          <br />
          Yourshop Family
        </h2>
        <div
          style={{
            fontFamily: "var(--sans)",
            fontSize: "13px",
            fontWeight: 500,
            color: "var(--gold)",
            letterSpacing: "0.08em",
            marginBottom: "32px",
          }}
        >
          #YOURSHOPBD
        </div>
        <a
          href="/products"
          style={{
            fontFamily: "var(--sans)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "14px 36px",
            background: "var(--gold)",
            color: "var(--black)",
            textDecoration: "none",
            display: "inline-block",
            border: "none",
            cursor: "pointer",
          }}
        >
          Shop the Collection
        </a>
      </div>
    </section>
  );
}
