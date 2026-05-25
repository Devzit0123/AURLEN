"use client";
const reviews = [
  {
    name: "Rahim Ahmed",
    loc: "Dhaka, Bangladesh",
    text: "The blazer I ordered was impeccably crafted. Fabric quality outstanding and the fit was perfect.",
    stars: 5,
  },
  {
    name: "Fariha Islam",
    loc: "Chittagong, Bangladesh",
    text: "Ordered the Eid Panjabi and received it in 2 days. Stunning embroidery work.",
    stars: 5,
  },
  {
    name: "Tanvir Hassan",
    loc: "Sylhet, Bangladesh",
    text: "Best menswear brand in Bangladesh. The formal shirts rival international brands.",
    stars: 5,
  },
];

export default function Reviews() {
  return (
    <section style={{ background: "var(--black2)", padding: "80px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <span
          style={{
            fontFamily: "var(--sans)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--gold)",
            display: "block",
            marginBottom: "12px",
          }}
        >
          Client Reviews
        </span>
        <h2
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(32px,5vw,52px)",
            fontWeight: 400,
            letterSpacing: "0.12em",
            color: "var(--white)",
          }}
        >
          What Our Clients Say
        </h2>
        <div
          style={{
            width: "60px",
            height: "1px",
            background: "var(--gold)",
            margin: "16px auto 0",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {reviews.map((r, i) => (
          <div
            key={i}
            style={{
              background: "#1a1a1a",
              border: "1px solid #2a2a2a",
              padding: "32px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              style={{
                color: "var(--gold)",
                fontSize: "14px",
                letterSpacing: "3px",
              }}
            >
              {"★".repeat(r.stars)}
            </div>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: "16px",
                fontStyle: "italic",
                color: "rgba(255,255,255,0.75)",
                lineHeight: 1.7,
                flex: 1,
              }}
            >
              "{r.text}"
            </p>
            <div>
              <div
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--white)",
                  marginBottom: "4px",
                }}
              >
                {r.name}
              </div>
              <div
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: "11px",
                  color: "var(--text-muted)",
                }}
              >
                {r.loc}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center" }}>
        <a
          href="#"
          style={{
            fontFamily: "var(--sans)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "14px 40px",
            background: "transparent",
            color: "var(--white)",
            border: "1px solid #333",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <svg width="16" height="16" fill="#4267B2" viewBox="0 0 24 24">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
          </svg>
          See All Reviews on Facebook →
        </a>
      </div>
    </section>
  );
}
