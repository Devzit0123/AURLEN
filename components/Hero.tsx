"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && e.target.classList.add("visible"),
      { threshold: 0.1 },
    );
    el.querySelectorAll("[data-reveal]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        height: "calc(100vh - 90px)",
        minHeight: "560px",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, #1a1008 0%, #2c1f0a 40%, #0d1520 100%)",
        }}
      />
      <img
        src="https://images.unsplash.com/photo-1516826957135-700dedea698c?w=1400&q=80"
        alt="Hero"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.55,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: "80px",
          textAlign: "center",
        }}
      >
        <div
          data-reveal
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(42px, 8vw, 96px)",
            fontWeight: 300,
            letterSpacing: "0.28em",
            color: "var(--white)",
            lineHeight: 1,
            textShadow: "0 2px 40px rgba(0,0,0,0.5)",
          }}
        >
          YOURSHOP BANGLADESH
        </div>
        <div
          data-reveal
          style={{
            fontFamily: "var(--sans)",
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.55)",
            marginTop: "10px",
            textTransform: "uppercase",
          }}
        >
          Spring / Summer '26 — New Collection Live
        </div>
        <div
          data-reveal
          style={{ marginTop: "36px", display: "flex", gap: "16px" }}
        >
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
            }}
          >
            Shop Now
          </a>
          <a
            href="/products"
            style={{
              fontFamily: "var(--sans)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              padding: "14px 36px",
              background: "transparent",
              color: "var(--white)",
              border: "1px solid rgba(255,255,255,0.4)",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Explore Collection
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: "1px",
            height: "40px",
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.4))",
            animation: "scrollPulse 1.8s ease-in-out infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%,100%{opacity:.4;transform:scaleY(1)}
          50%{opacity:1;transform:scaleY(1.2)}
        }
      `}</style>
    </section>
  );
}
