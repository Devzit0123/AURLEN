import { prisma } from "@/lib/prisma";
import UpdateOrderStatus from "./UpdateOrderStatus";

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: { include: { product: true } } },
  });

  const statusColor: Record<string, string> = {
    pending: "#f59e0b",
    completed: "#22c55e",
    cancelled: "#e5202e",
    processing: "#3b82f6",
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
            marginBottom: 4,
          }}
        >
          Orders
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 13,
            color: "rgba(255,255,255,.4)",
          }}
        >
          {orders.length} total orders
        </p>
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
              {[
                "Order ID",
                "Customer",
                "Email",
                "Items",
                "Total",
                "Status",
                "Date",
              ].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "12px 20px",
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
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    padding: "48px",
                    textAlign: "center",
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 13,
                    color: "rgba(255,255,255,.3)",
                  }}
                >
                  No orders yet
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.id}
                  style={{ borderBottom: "1px solid #1a1a1a" }}
                >
                  <td
                    style={{
                      padding: "14px 20px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 12,
                      color: "var(--gold)",
                    }}
                  >
                    #{order.id.slice(-6).toUpperCase()}
                  </td>
                  <td
                    style={{
                      padding: "14px 20px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 13,
                      color: "rgba(255,255,255,.75)",
                    }}
                  >
                    {order.customerName}
                  </td>
                  <td
                    style={{
                      padding: "14px 20px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 12,
                      color: "rgba(255,255,255,.4)",
                    }}
                  >
                    {order.email}
                  </td>
                  <td
                    style={{
                      padding: "14px 20px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 12,
                      color: "rgba(255,255,255,.5)",
                    }}
                  >
                    {order.items
                      .map((i) => `${i.product.name} ×${i.quantity}`)
                      .join(", ")}
                  </td>
                  <td
                    style={{
                      padding: "14px 20px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 13,
                      color: "#fff",
                      fontWeight: 600,
                    }}
                  >
                    ৳ {order.total.toLocaleString()}
                  </td>
                  <td style={{ padding: "14px 20px" }}>
                    <UpdateOrderStatus id={order.id} current={order.status} />
                  </td>
                  <td
                    style={{
                      padding: "14px 20px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 12,
                      color: "rgba(255,255,255,.4)",
                    }}
                  >
                    {new Date(order.createdAt).toLocaleDateString()}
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
