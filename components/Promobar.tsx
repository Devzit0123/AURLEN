"use client";
export default function PromoBar() {
  const msg = "🔥 20% Off — Free delivery on orders over ৳ 2,500 — Call: +880 1313 767 678";
  const items = Array(6).fill(msg);
  return (
    <div style={{ background: "var(--gold)", overflow: "hidden", padding: "14px 0" }}>
      <div className="animate-ticker-fast" style={{ display: "flex", width: "max-content" }}>
        {items.map((item, i) => (
          <span key={i} style={{ whiteSpace: "nowrap", fontFamily: "var(--sans)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.2em", color: "var(--black)", padding: "0 40px", textTransform: "uppercase" }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}