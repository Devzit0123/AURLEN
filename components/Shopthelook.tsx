"use client";
import { useEffect, useRef } from "react";

const looks = [
  {
    img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500&q=80",
  },
  {
    img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&q=80",
  },
  {
    img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80",
  },
  {
    img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80",
  },
];

export default function ShopTheLook() {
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
    <section ref={ref} style={{ background: "#ede8dc", padding: "80px 40px" }}>
      <div data-reveal style={{ textAlign: "center", marginBottom: 48 }}>
        <span
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: ".3em",
            textTransform: "uppercase",
            color: "#c9a84c",
            display: "block",
            marginBottom: 12,
          }}
        >
          Our Collection
        </span>
        <h2
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 400,
            letterSpacing: ".12em",
          }}
        >
          Shop the Look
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
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
      >
        {looks.map((look, i) => (
          <LookCard key={i} img={look.img} delay={i + 1} />
        ))}
      </div>
    </section>
  );
}

function LookCard({ img, delay }: { img: string; delay: number }) {
  return (
    <div
      data-reveal
      data-reveal-delay={String(delay)}
      style={{
        position: "relative",
        aspectRatio: "3/4",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        const imgEl = e.currentTarget.querySelector("img") as HTMLElement;
        const overlay = e.currentTarget.querySelector(
          ".look-overlay",
        ) as HTMLElement;
        const btn = e.currentTarget.querySelector("button") as HTMLElement;
        if (imgEl) imgEl.style.transform = "scale(1.05)";
        if (overlay) overlay.style.background = "rgba(0,0,0,.35)";
        if (btn) {
          btn.style.opacity = "1";
          btn.style.transform = "translateY(0)";
        }
      }}
      onMouseLeave={(e) => {
        const imgEl = e.currentTarget.querySelector("img") as HTMLElement;
        const overlay = e.currentTarget.querySelector(
          ".look-overlay",
        ) as HTMLElement;
        const btn = e.currentTarget.querySelector("button") as HTMLElement;
        if (imgEl) imgEl.style.transform = "scale(1)";
        if (overlay) overlay.style.background = "rgba(0,0,0,0)";
        if (btn) {
          btn.style.opacity = "0";
          btn.style.transform = "translateY(8px)";
        }
      }}
    >
      <img
        src={img}
        alt="Shop the Look"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "transform .5s ease",
        }}
      />
      <div
        className="look-overlay"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0)",
          transition: "background .3s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <button
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: ".18em",
            textTransform: "uppercase",
            background: "#c9a84c",
            color: "#0d0d0d",
            border: "none",
            padding: "10px 22px",
            cursor: "pointer",
            opacity: 0,
            transform: "translateY(8px)",
            transition: "all .3s",
          }}
        >
          Shop Look
        </button>
      </div>
    </div>
  );
}
