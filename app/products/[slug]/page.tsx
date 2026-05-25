import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await prisma.product.findUnique({
    where: { id: params.slug },
  });

  if (!product) notFound();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--black)",
        padding: "120px 40px 80px",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
        }}
      >
        {/* Image */}
        <div
          style={{
            aspectRatio: "3/4",
            background: "#1a1a1a",
            overflow: "hidden",
          }}
        >
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 60,
              }}
            >
              👕
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ paddingTop: 40 }}>
          <div
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 10,
              letterSpacing: ".22em",
              color: "rgba(255,255,255,.4)",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            {product.category ?? "AURLEN"}
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif), Georgia, serif",
              fontSize: 40,
              fontWeight: 400,
              color: "var(--white)",
              letterSpacing: ".08em",
              marginBottom: 20,
              lineHeight: 1.2,
            }}
          >
            {product.name}
          </h1>
          <div
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 28,
              color: "var(--gold)",
              fontWeight: 600,
              marginBottom: 32,
            }}
          >
            ৳ {product.price.toLocaleString()}
          </div>
          <div
            style={{
              width: 40,
              height: 1,
              background: "rgba(255,255,255,.15)",
              marginBottom: 32,
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 14,
              color: "rgba(255,255,255,.6)",
              lineHeight: 1.8,
              marginBottom: 40,
            }}
          >
            {product.description}
          </p>

          {product.stock > 0 ? (
            <AddToCartButton product={product} />
          ) : (
            <div
              style={{
                width: "100%",
                padding: "16px",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.3)",
                textAlign: "center",
              }}
            >
              Sold Out
            </div>
          )}

          <div
            style={{
              marginTop: 32,
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 12,
              color: "rgba(255,255,255,.3)",
            }}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </div>
        </div>
      </div>
    </div>
  );
}
