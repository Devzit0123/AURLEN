import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--black)",
        padding: "120px 40px 80px",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ marginBottom: 48 }}>
          <h1
            style={{
              fontFamily: "var(--font-serif), Georgia, serif",
              fontSize: 48,
              fontWeight: 400,
              color: "var(--white)",
              letterSpacing: ".12em",
              marginBottom: 8,
            }}
          >
            ALL PRODUCTS
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,.4)",
            }}
          >
            {products.length} pieces
          </p>
        </div>

        {products.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "80px 0",
              color: "rgba(255,255,255,.3)",
              fontFamily: "var(--font-sans), sans-serif",
            }}
          >
            No products yet.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
            }}
          >
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                style={{ textDecoration: "none", display: "block" }}
              >
                <div style={{ cursor: "pointer" }}>
                  <div
                    style={{
                      aspectRatio: "3/4",
                      background: "#1a1a1a",
                      marginBottom: 16,
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform .6s ease",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform = "scale(1.05)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = "scale(1)")
                        }
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 40,
                        }}
                      >
                        👕
                      </div>
                    )}
                    {product.stock === 0 && (
                      <div
                        style={{
                          position: "absolute",
                          top: 12,
                          left: 12,
                          background: "#e5202e",
                          color: "#fff",
                          fontFamily: "var(--font-sans), sans-serif",
                          fontSize: 9,
                          fontWeight: 700,
                          letterSpacing: ".16em",
                          textTransform: "uppercase",
                          padding: "4px 8px",
                        }}
                      >
                        Sold Out
                      </div>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 11,
                      color: "rgba(255,255,255,.4)",
                      letterSpacing: ".14em",
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    {product.category ?? "AURLEN"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-serif), Georgia, serif",
                      fontSize: 16,
                      color: "var(--white)",
                      marginBottom: 6,
                    }}
                  >
                    {product.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 14,
                      color: "var(--gold)",
                      fontWeight: 600,
                    }}
                  >
                    ৳ {product.price.toLocaleString()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
