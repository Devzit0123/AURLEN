"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface ProductFormProps {
  product?: {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string | null;
    category: string | null;
  };
}

const categories = [
  "Menswear",
  "Active Wear",
  "Formal Wear",
  "Denim & Bottoms",
  "Premium Collection",
  "Winter Collection",
  "Eid Collection",
];

export default function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: product?.name || "",
    description: product?.description || "",
    price: product?.price || 0,
    stock: product?.stock || 0,
    imageUrl: product?.imageUrl || "",
    category: product?.category || "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const url = product
      ? `/api/admin/products/${product.id}`
      : "/api/admin/products";
    const method = product ? "PUT" : "POST";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.push("/admin/products");
    router.refresh();
  }

  const inputStyle = {
    width: "100%",
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    padding: "12px 16px",
    fontFamily: "var(--font-sans), sans-serif",
    fontSize: 13,
    color: "#fff",
    outline: "none",
    boxSizing: "border-box" as const,
  };

  const labelStyle = {
    fontFamily: "var(--font-sans), sans-serif",
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: ".18em",
    textTransform: "uppercase" as const,
    color: "rgba(255,255,255,.45)",
    display: "block",
    marginBottom: 8,
  };

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: 32,
            fontWeight: 400,
            color: "#fff",
            letterSpacing: ".08em",
          }}
        >
          {product ? "Edit Product" : "Add Product"}
        </h1>
      </div>

      <div
        style={{
          background: "#141414",
          border: "1px solid #1e1e1e",
          borderRadius: 8,
          padding: 32,
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 640,
          }}
        >
          <div>
            <label style={labelStyle}>Product Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Description</label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
              rows={4}
              required
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
          >
            <div>
              <label style={labelStyle}>Price (৳)</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) =>
                  setForm((p) => ({ ...p, price: Number(e.target.value) }))
                }
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Stock</label>
              <input
                type="number"
                value={form.stock}
                onChange={(e) =>
                  setForm((p) => ({ ...p, stock: Number(e.target.value) }))
                }
                required
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Category</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm((p) => ({ ...p, category: e.target.value }))
              }
              style={inputStyle}
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={labelStyle}>Image URL</label>
            <input
              type="text"
              value={form.imageUrl}
              onChange={(e) =>
                setForm((p) => ({ ...p, imageUrl: e.target.value }))
              }
              placeholder="https://..."
              style={inputStyle}
            />
          </div>

          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="Preview"
              style={{
                width: 120,
                height: 144,
                objectFit: "cover",
                border: "1px solid #2a2a2a",
              }}
            />
          )}

          <div style={{ display: "flex", gap: 12, paddingTop: 8 }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "var(--gold)",
                color: "#0a0a0a",
                border: "none",
                padding: "12px 32px",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                cursor: "pointer",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading
                ? "Saving..."
                : product
                  ? "Update Product"
                  : "Add Product"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/admin/products")}
              style={{
                background: "transparent",
                color: "rgba(255,255,255,.5)",
                border: "1px solid #2a2a2a",
                padding: "12px 24px",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
