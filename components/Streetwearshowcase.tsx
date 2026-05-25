"use client";
import { useEffect, useRef } from "react";

const reels = [
  {
    img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80",
  },
  {
    img: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=400&q=80",
  },
  {
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
  },
];

export default function StreetWearShowcase() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    ref.current
      ?.querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} style={{ background: "#0d0d0d", padding: "80px 40px" }}>
      <div data-reveal style={{ textAlign: "center", marginBottom: 48 }}>
        <h2
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 400,
            letterSpacing: ".12em",
            color: "#fff",
          }}
        >
          Streetwear Showcase
        </h2>
        <div
          style={{
            width: 60,
            height: 1,
            background: "#c9a84c",
            margin: "16px auto 0",
          }}
        />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}
      >
        {reels.map((reel, i) => (
          <div
            key={i}
            data-reveal
            data-reveal-delay={String(i + 1)}
            style={{
              position: "relative",
              aspectRatio: "9/16",
              background: "#1a1a1a",
              overflow: "hidden",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              const img = e.currentTarget.querySelector("img") as HTMLElement;
              if (img) img.style.opacity = "0.9";
            }}
            onMouseLeave={(e) => {
              const img = e.currentTarget.querySelector("img") as HTMLElement;
              if (img) img.style.opacity = "0.7";
            }}
          >
            <img
              src={reel.img}
              alt={`Reel ${i + 1}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.7,
                transition: "opacity .3s",
              }}
            />
            <span
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                background: "#c9a84c",
                color: "#0d0d0d",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: ".14em",
                padding: "4px 10px",
                textTransform: "uppercase",
              }}
            >
              Reel
            </span>
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: 16,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background:
                  "linear-gradient(to top, rgba(0,0,0,.7) 0%, transparent 100%)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-sans), sans-serif",
                  fontSize: 11,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: "#c9a84c",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 700,
                    color: "#0d0d0d",
                  }}
                >
                  A
                </span>
                AurlenBD
              </span>
              <button
                style={{
                  background: "#1877F2",
                  border: "none",
                  borderRadius: 4,
                  padding: "4px 10px",
                  fontSize: 10,
                  fontWeight: 700,
                  cursor: "pointer",
                  color: "#fff",
                  fontFamily: "var(--font-sans), sans-serif",
                  letterSpacing: ".1em",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <svg
                  width="10"
                  height="10"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
                Facebook
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
