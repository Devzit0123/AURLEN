"use client";
export default function Footer() {
  return (
    <footer style={{ background: "var(--black)", padding: "72px 40px 32px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
          gap: "48px",
          marginBottom: "56px",
        }}
      >
        {/* Brand col */}
        <div>
          <div
            style={{
              fontFamily: "var(--serif)",
              fontSize: "28px",
              fontWeight: 400,
              letterSpacing: "0.22em",
              color: "var(--gold)",
              marginBottom: "4px",
            }}
          >
            YOURSHOP
          </div>
          <div
            style={{
              fontFamily: "var(--sans)",
              fontSize: "9px",
              fontWeight: 500,
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.45)",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Take In. Stand Out.
          </div>
          <div
            style={{
              width: "40px",
              height: "1px",
              background: "var(--gold)",
              marginBottom: "20px",
            }}
          />
          <p
            style={{
              fontFamily: "var(--sans)",
              fontSize: "13px",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.8,
              marginBottom: "28px",
            }}
          >
            Find your next signature look. We craft every piece for the modern
            Bangladeshi man and woman — quality without compromise.
          </p>
          {[
            {
              icon: "📞",
              label: "Phone / Whatsapp",
              value: "+880 1313 767 678",
            },
            { icon: "✉️", label: "Email", value: "info@yourshop.com" },
            { icon: "📍", label: "Location", value: "Chittagong, Bangladesh" },
          ].map((c) => (
            <div
              key={c.label}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                marginBottom: "14px",
              }}
            >
              <span style={{ fontSize: "14px", marginTop: "2px" }}>
                {c.icon}
              </span>
              <div>
                <div
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: "9px",
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    marginBottom: "2px",
                  }}
                >
                  {c.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.65)",
                  }}
                >
                  {c.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div>
          <div
            style={{
              fontFamily: "var(--sans)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--white)",
              marginBottom: "24px",
            }}
          >
            Quick Links
          </div>
          {["Home", "Shop", "Categories", "About Us", "Contact"].map((l) => (
            <a
              key={l}
              href="#"
              style={{
                display: "block",
                fontFamily: "var(--sans)",
                fontSize: "13px",
                color: "rgba(255,255,255,0.45)",
                textDecoration: "none",
                marginBottom: "12px",
                letterSpacing: "0.04em",
              }}
            >
              {l}
            </a>
          ))}
        </div>

        {/* Support */}
        <div>
          <div
            style={{
              fontFamily: "var(--sans)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--white)",
              marginBottom: "24px",
            }}
          >
            Get Support
          </div>
          {[
            "Shipping Policy",
            "Return & Exchange",
            "FAQs",
            "How to Buy",
            "Terms & Conditions",
            "Privacy Policy",
            "Payment Policy",
          ].map((l) => (
            <a
              key={l}
              href="#"
              style={{
                display: "block",
                fontFamily: "var(--sans)",
                fontSize: "13px",
                color: "rgba(255,255,255,0.45)",
                textDecoration: "none",
                marginBottom: "12px",
                letterSpacing: "0.04em",
              }}
            >
              {l}
            </a>
          ))}
        </div>

        {/* Newsletter */}
        <div>
          <div
            style={{
              fontFamily: "var(--sans)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--white)",
              marginBottom: "24px",
            }}
          >
            Newsletter
          </div>
          <p
            style={{
              fontFamily: "var(--sans)",
              fontSize: "12px",
              color: "rgba(255,255,255,0.4)",
              lineHeight: 1.7,
              marginBottom: "20px",
            }}
          >
            Subscribe for early access to new collections, exclusive deals, and
            member-only discounts.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              style={{
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                padding: "12px 16px",
                fontFamily: "var(--sans)",
                fontSize: "12px",
                color: "var(--white)",
                outline: "none",
              }}
            />
            <button
              style={{
                background: "var(--gold)",
                color: "var(--black)",
                border: "none",
                padding: "12px",
                fontFamily: "var(--sans)",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Subscribe Now
            </button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {["Bkash", "Nagad", "Rocket", "COD"].map((p) => (
              <span
                key={p}
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  background: "#1a1a1a",
                  border: "1px solid #2a2a2a",
                  color: "rgba(255,255,255,0.55)",
                  padding: "5px 12px",
                }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid #1e1e1e",
          paddingTop: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--sans)",
            fontSize: "11px",
            color: "rgba(255,255,255,0.25)",
            letterSpacing: "0.06em",
          }}
        >
          © 2026 YourShop Limited. All rights reserved.
        </span>
        <div style={{ display: "flex", gap: "16px" }}>
          {["FB", "IG", "WA"].map((s) => (
            <a
              key={s}
              href="#"
              style={{
                width: "32px",
                height: "32px",
                border: "1px solid #2a2a2a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(255,255,255,0.4)",
                textDecoration: "none",
                fontFamily: "var(--sans)",
                fontSize: "10px",
              }}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
