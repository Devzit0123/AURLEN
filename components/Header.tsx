"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = useCartStore((s) => s.items);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <header
        style={{
          background: "#0d0d0d",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,.5)" : "none",
          transition: "box-shadow .3s",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            height: 64,
            padding: "0 40px",
          }}
        >
          <div />

          <Link
            href="/"
            style={{ textDecoration: "none", textAlign: "center" }}
          >
            <span
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                fontSize: 26,
                fontWeight: 400,
                letterSpacing: ".22em",
                color: "#c9a84c",
                display: "block",
                lineHeight: 1,
              }}
            >
              AURLEN
            </span>
            <span
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 9,
                fontWeight: 500,
                letterSpacing: ".28em",
                color: "rgba(255,255,255,.45)",
                display: "block",
                marginTop: 3,
                textTransform: "uppercase",
              }}
            >
              Take In. Stand Out.
            </span>
          </Link>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 20,
            }}
          >
            <button
              onClick={() => {
                const el = document.getElementById("search-overlay");
                if (el) el.style.display = "flex";
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255,255,255,.75)",
                transition: "color .2s",
                padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,.75)")
              }
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>

            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255,255,255,.75)",
                transition: "color .2s",
                padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,.75)")
              }
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
            </button>

            <button
              onClick={() => {
                const drawer = document.getElementById("cart-drawer");
                const overlay = document.getElementById("cart-overlay");
                if (drawer) drawer.classList.add("open");
                if (overlay) overlay.classList.add("open");
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255,255,255,.75)",
                position: "relative",
                transition: "color .2s",
                padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,.75)")
              }
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {count > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -8,
                    background: "#c9a84c",
                    color: "#0d0d0d",
                    borderRadius: "50%",
                    width: 16,
                    height: 16,
                    fontSize: 9,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {count}
                </span>
              )}
            </button>

            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255,255,255,.75)",
                transition: "color .2s",
                padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,.75)")
              }
            >
              <svg
                width="20"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 20 14"
              >
                <line x1="0" y1="1" x2="20" y2="1" />
                <line x1="0" y1="7" x2="20" y2="7" />
                <line x1="0" y1="13" x2="20" y2="13" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom nav - centered */}
        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 36,
            padding: "10px 40px",
            borderTop: "1px solid rgba(255,255,255,.06)",
          }}
        >
          {[
            { label: "Home", href: "/" },
            { label: "About Page", href: "/about" },
            { label: "Shop", href: "/products" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: ".14em",
                color: "rgba(255,255,255,.75)",
                textDecoration: "none",
                textTransform: "uppercase",
                transition: "color .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,.75)")
              }
            >
              {item.label}
            </Link>
          ))}

          <button
            onClick={() => setMegaOpen(!megaOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: ".14em",
              color: megaOpen ? "#c9a84c" : "rgba(255,255,255,.75)",
              textTransform: "uppercase",
              transition: "color .2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
            onMouseLeave={(e) => {
              if (!megaOpen)
                e.currentTarget.style.color = "rgba(255,255,255,.75)";
            }}
          >
            Category ▾
          </button>
        </nav>

        {/* Mega Menu */}
        {megaOpen && (
          <>
            <div
              style={{ position: "fixed", inset: 0, zIndex: 98, top: 108 }}
              onClick={() => setMegaOpen(false)}
            />
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                background: "#fff",
                zIndex: 99,
                padding: "40px 60px",
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 40,
                borderTop: "2px solid #c9a84c",
                boxShadow: "0 16px 48px rgba(0,0,0,.15)",
              }}
            >
              <MegaCol
                title="Menswear"
                links={[
                  { label: "T-Shirt", gold: true },
                  { label: "— Oversized", sub: true },
                  { label: "— Crop", sub: true },
                  { label: "— Boxy Fit", sub: true },
                  { label: "Active Wear", bold: true },
                  { label: "Vest" },
                  { label: "Men's Premium Shorts" },
                ]}
              />
              <MegaCol
                title="Pant Section"
                links={[
                  { label: "Jeans", bold: true },
                  { label: "Trousers", bold: true },
                  { label: "Formal Pants" },
                  { label: "Chinos Pant" },
                ]}
                secondTitle="No Label (Unisex)"
              />
              <MegaCol
                title="Winter Collection"
                links={[
                  { label: "Hoodies" },
                  { label: "Sweat Pants" },
                  { label: "Sweat Shirt" },
                  { label: "Jackets" },
                ]}
                secondTitle="Flash Sale"
                secondLinks={[{ label: "All Items", sale: true }]}
              />
              <MegaCol
                title="Eid Collection"
                links={[{ label: "Panjabi" }, { label: "Paijama" }]}
                secondTitle="Elite Drop"
                secondLinks={[{ label: "All Items", featured: true }]}
              />
            </div>
          </>
        )}
      </header>
    </>
  );
}

function MegaCol({
  title,
  links,
  secondTitle,
  secondLinks,
}: {
  title: string;
  links: {
    label: string;
    gold?: boolean;
    bold?: boolean;
    sub?: boolean;
    sale?: boolean;
    featured?: boolean;
  }[];
  secondTitle?: string;
  secondLinks?: { label: string; sale?: boolean; featured?: boolean }[];
}) {
  return (
    <div>
      <div
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: ".24em",
          textTransform: "uppercase",
          color: "#0d0d0d",
          marginBottom: 16,
          paddingBottom: 10,
          borderBottom: "1px solid #eee",
        }}
      >
        {title}
      </div>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href="/products"
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 12,
                color: l.gold
                  ? "#c9a84c"
                  : l.sale
                    ? "#e5202e"
                    : l.featured
                      ? "#22a06b"
                      : "#444",
                textDecoration: "none",
                fontWeight:
                  l.bold || l.gold || l.sale || l.featured ? 700 : 400,
                letterSpacing: ".06em",
                transition: "color .15s",
                paddingLeft: l.sub ? 8 : 0,
                display: "block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = l.gold
                  ? "#c9a84c"
                  : l.sale
                    ? "#e5202e"
                    : l.featured
                      ? "#22a06b"
                      : "#444")
              }
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      {secondTitle && (
        <>
          <div
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: ".24em",
              textTransform: "uppercase",
              color: "#0d0d0d",
              marginTop: 28,
              marginBottom: 14,
            }}
          >
            {secondTitle}
          </div>
          {secondLinks?.map((l) => (
            <Link
              key={l.label}
              href="/products"
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 12,
                color: l.sale ? "#e5202e" : l.featured ? "#22a06b" : "#444",
                textDecoration: "none",
                fontWeight: 700,
                letterSpacing: ".06em",
                transition: "color .15s",
                display: "block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = l.sale
                  ? "#e5202e"
                  : l.featured
                    ? "#22a06b"
                    : "#444")
              }
            >
              {l.label}
            </Link>
          ))}
        </>
      )}
    </div>
  );
}
