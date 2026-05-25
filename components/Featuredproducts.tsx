"use client";
import { useEffect, useRef, useState } from "react";
import { useCartStore } from "@/store/cartStore";

const staticProducts = [
  {
    id: "1",
    name: "Essential Oversized Tee — White",
    price: 990,
    img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
    badge: undefined as string | undefined,
    originalPrice: undefined as number | undefined,
  },
  {
    id: "2",
    name: "Polo Shirt Regular — Navy",
    price: 1390,
    img: "https://images.unsplash.com/photo-1625910513595-fb3e55f5e2bc?w=600&q=80",
    badge: "New",
    originalPrice: undefined as number | undefined,
  },
  {
    id: "3",
    name: "Slim Fit Trouser",
    price: 1890,
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
    badge: undefined as string | undefined,
    originalPrice: undefined as number | undefined,
  },
  {
    id: "4",
    name: "Winter Hoodie Premium — Charcoal",
    price: 2490,
    img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
    badge: "Sale",
    originalPrice: 2990,
  },
  {
    id: "5",
    name: "Slim Fit Formal Shirt — White",
    price: 1590,
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80",
    badge: undefined as string | undefined,
    originalPrice: undefined as number | undefined,
  },
  {
    id: "6",
    name: "New Collection",
    price: 2190,
    img: "https://images.unsplash.com/photo-1578768079052-aa76e52ff9ea?w=600&q=80",
    badge: "New",
    originalPrice: undefined as number | undefined,
  },
  {
    id: "7",
    name: "Boxy Crop Tee — Black",
    price: 890,
    img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&q=80",
    badge: undefined as string | undefined,
    originalPrice: undefined as number | undefined,
  },
  {
    id: "8",
    name: "Panjabi Eid Edition — Ivory",
    price: 3490,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    badge: "Hot",
    originalPrice: undefined as number | undefined,
  },
];

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string | null;
  category?: string | null;
  stock?: number;
}

export default function FeaturedProducts({
  products,
}: {
  products?: Product[];
}) {
  const ref = useRef<HTMLElement>(null);
  const addItem = useCartStore((s) => s.addItem);

  const displayProducts =
    products && products.length > 0
      ? products.slice(0, 8).map((p) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          img: p.imageUrl || staticProducts[0].img,
          badge: undefined as string | undefined,
          originalPrice: undefined as number | undefined,
        }))
      : staticProducts;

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
    <section ref={ref} style={{ background: "#f5f0e6", padding: "80px 40px" }}>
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
          New Arrivals
        </span>
        <h2
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 400,
            letterSpacing: ".12em",
            color: "#0d0d0d",
          }}
        >
          Shop the Collection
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
          gap: 24,
        }}
      >
        {displayProducts.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            delay={(i % 4) + 1}
            onAddToCart={() => {
              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
                imageUrl: product.img,
              });
              const drawer = document.getElementById("cart-drawer");
              const overlay = document.getElementById("cart-overlay");
              if (drawer) drawer.classList.add("open");
              if (overlay) overlay.classList.add("open");
            }}
          />
        ))}
      </div>

      <div data-reveal style={{ textAlign: "center", marginTop: 56 }}>
        <button
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: ".22em",
            textTransform: "uppercase",
            padding: "16px 56px",
            background: "transparent",
            color: "#0d0d0d",
            border: "1px solid #0d0d0d",
            cursor: "pointer",
            borderRadius: 40,
            transition: "all .3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#0d0d0d";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#0d0d0d";
          }}
        >
          Load More
        </button>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  delay,
  onAddToCart,
}: {
  product: {
    id: string;
    name: string;
    price: number;
    img: string;
    badge?: string;
    originalPrice?: number;
  };
  delay: number;
  onAddToCart: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      data-reveal
      data-reveal-delay={String(delay)}
      style={{ cursor: "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          aspectRatio: "3/4",
          background: "#e8e2d6",
          marginBottom: 14,
        }}
      >
        <img
          src={product.img}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform .5s ease",
            transform: hovered ? "scale(1.04)" : "scale(1)",
          }}
        />

        {product.badge && (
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
              letterSpacing: ".12em",
              padding: "4px 10px",
              textTransform: "uppercase",
            }}
          >
            {product.badge}
          </span>
        )}

        <div
          style={{
            position: "absolute",
            bottom: hovered ? 0 : -48,
            left: 0,
            right: 0,
            transition: "bottom .3s ease",
            display: "flex",
          }}
        >
          <button
            onClick={onAddToCart}
            style={{
              flex: 1,
              background: "#0d0d0d",
              color: "#fff",
              border: "none",
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              padding: "12px 8px",
              cursor: "pointer",
              transition: "background .2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#c9a84c";
              e.currentTarget.style.color = "#0d0d0d";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#0d0d0d";
              e.currentTarget.style.color = "#fff";
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: ".16em",
          textTransform: "uppercase",
          color: "#0d0d0d",
          marginBottom: 6,
        }}
      >
        {product.name}
      </div>

      <div
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: 13,
          color: "#0d0d0d",
        }}
      >
        <span style={{ fontSize: 11 }}>৳</span> {product.price.toLocaleString()}
        {product.originalPrice && (
          <span
            style={{
              textDecoration: "line-through",
              color: "#888",
              marginLeft: 8,
              fontSize: 11,
            }}
          >
            ৳ {product.originalPrice.toLocaleString()}
          </span>
        )}
      </div>
    </div>
  );
}
