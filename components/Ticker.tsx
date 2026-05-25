"use client";
export default function Ticker() {
  const items = [
    "26 — Phase 01  //  A quiet place to begin the season.",
    "Free Delivery  //  On all orders over ৳ 2,500",
    "New Arrivals  //  Spring / Summer '26 Collection is Live",
  ];
  const doubled = [...items, ...items];

  return (
    <div
      style={{
        background: "var(--black)",
        overflow: "hidden",
        padding: "10px 0",
      }}
    >
      <div
        className="animate-ticker"
        style={{ display: "flex", width: "max-content" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              whiteSpace: "nowrap",
              fontFamily: "var(--sans)",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.18em",
              color: "var(--white)",
              padding: "0 48px",
              textTransform: "uppercase",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
