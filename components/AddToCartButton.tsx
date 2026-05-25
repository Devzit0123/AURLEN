"use client";
import { useCartStore } from "@/store/cartStore";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string | null;
}

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  function handleAdd() {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl ?? undefined,
    });
  }

  return (
    <button
      onClick={handleAdd}
      style={{
        width: "100%",
        padding: "16px",
        background: "var(--gold)",
        color: "var(--black)",
        border: "none",
        fontFamily: "var(--font-sans), sans-serif",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: ".18em",
        textTransform: "uppercase",
        cursor: "pointer",
        transition: "opacity .2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      Add to Cart
    </button>
  );
}
