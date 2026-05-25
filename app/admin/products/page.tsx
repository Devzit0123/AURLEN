import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteProductButton from "./DeleteProductButton";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 32,
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "var(--font-serif), Georgia, serif",
              fontSize: 32,
              fontWeight: 400,
              color: "#fff",
              letterSpacing: ".08em",
              marginBottom: 4,
            }}
          >
            Products
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,.4)",
            }}
          >
            {products.length} products in inventory
          </p>
        </div>
        <Link
          href="/admin/products/new"
          style={{
            background: "var(--gold)",
            color: "#0a0a0a",
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            padding: "12px 24px",
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          + Add Product
        </Link>
      </div>

      <div
        style={{
          background: "#141414",
          border: "1px solid #1e1e1e",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #1e1e1e" }}>
              {["Product", "Category", "Price", "Stock", "Actions"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "12px 24px",
                    textAlign: "left",
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: ".16em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.35)",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    padding: "48px 24px",
                    textAlign: "center",
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 13,
                    color: "rgba(255,255,255,.3)",
                  }}
                >
                  No products yet.{" "}
                  <Link
                    href="/admin/products/new"
                    style={{ color: "var(--gold)" }}
                  >
                    Add your first product →
                  </Link>
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  style={{ borderBottom: "1px solid #1a1a1a" }}
                >
                  <td style={{ padding: "14px 24px" }}>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 12 }}
                    >
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          style={{
                            width: 48,
                            height: 56,
                            objectFit: "cover",
                            background: "#2a2a2a",
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: 48,
                            height: 56,
                            background: "#2a2a2a",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 20,
                          }}
                        >
                          📦
                        </div>
                      )}
                      <div>
                        <div
                          style={{
                            fontFamily: "var(--font-sans), sans-serif",
                            fontSize: 13,
                            color: "#fff",
                            fontWeight: 500,
                            marginBottom: 2,
                          }}
                        >
                          {product.name}
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--font-sans), sans-serif",
                            fontSize: 11,
                            color: "rgba(255,255,255,.35)",
                          }}
                        >
                          {product.id.slice(-8)}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td
                    style={{
                      padding: "14px 24px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 12,
                      color: "rgba(255,255,255,.5)",
                    }}
                  >
                    {product.category || "—"}
                  </td>
                  <td
                    style={{
                      padding: "14px 24px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 13,
                      color: "var(--gold)",
                      fontWeight: 600,
                    }}
                  >
                    ৳ {product.price.toLocaleString()}
                  </td>
                  <td style={{ padding: "14px 24px" }}>
                    <span
                      style={{
                        background:
                          product.stock > 10
                            ? "#22c55e20"
                            : product.stock > 0
                              ? "#f59e0b20"
                              : "#e5202e20",
                        color:
                          product.stock > 10
                            ? "#22c55e"
                            : product.stock > 0
                              ? "#f59e0b"
                              : "#e5202e",
                        fontFamily: "var(--font-sans), sans-serif",
                        fontSize: 11,
                        fontWeight: 600,
                        padding: "4px 10px",
                        borderRadius: 4,
                      }}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td style={{ padding: "14px 24px" }}>
                    <div style={{ display: "flex", gap: 12 }}>
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        style={{
                          fontFamily: "var(--font-sans), sans-serif",
                          fontSize: 11,
                          color: "var(--gold)",
                          textDecoration: "none",
                        }}
                      >
                        Edit
                      </Link>
                      <DeleteProductButton id={product.id} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
