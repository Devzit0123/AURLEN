import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const [totalOrders, totalProducts, pendingOrders, recentOrders] =
    await Promise.all([
      prisma.order.count(),
      prisma.product.count(),
      prisma.order.count({ where: { status: "pending" } }),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { items: { include: { product: true } } },
      }),
    ]);

  const totalRevenue = await prisma.order.aggregate({ _sum: { total: true } });

  const stats = [
    {
      label: "Total Revenue",
      value: `৳ ${(totalRevenue._sum.total ?? 0).toLocaleString()}`,
      icon: "💰",
      sub: "+12% this month",
    },
    {
      label: "Total Orders",
      value: totalOrders,
      icon: "🛍️",
      sub: `${pendingOrders} pending`,
    },
    {
      label: "Products",
      value: totalProducts,
      icon: "📦",
      sub: "In inventory",
    },
    {
      label: "Pending Orders",
      value: pendingOrders,
      icon: "⏳",
      sub: "Needs action",
    },
  ];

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
          Dashboard
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 13,
            color: "rgba(255,255,255,.4)",
          }}
        >
          Welcome back, {session.user?.email}
        </p>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
          marginBottom: 40,
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              background: "#141414",
              border: "1px solid #1e1e1e",
              padding: "24px 20px",
              borderRadius: 8,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-sans), sans-serif",
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,.4)",
                }}
              >
                {stat.label}
              </div>
              <span style={{ fontSize: 20 }}>{stat.icon}</span>
            </div>
            <div
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                fontSize: 28,
                fontWeight: 400,
                color: "var(--gold)",
                marginBottom: 6,
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 11,
                color: "rgba(255,255,255,.35)",
              }}
            >
              {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div
        style={{
          background: "#141414",
          border: "1px solid #1e1e1e",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid #1e1e1e",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: "#fff",
              letterSpacing: ".08em",
            }}
          >
            Recent Orders
          </h2>
          <Link
            href="/admin/orders"
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 11,
              color: "var(--gold)",
              textDecoration: "none",
              letterSpacing: ".1em",
            }}
          >
            View All →
          </Link>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #1e1e1e" }}>
              {["Order", "Customer", "Items", "Total", "Status", "Date"].map(
                (h) => (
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
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {recentOrders.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    padding: "32px 24px",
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
              recentOrders.map((order) => (
                <tr
                  key={order.id}
                  style={{ borderBottom: "1px solid #1a1a1a" }}
                >
                  <td
                    style={{
                      padding: "14px 24px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 12,
                      color: "var(--gold)",
                    }}
                  >
                    #{order.id.slice(-6).toUpperCase()}
                  </td>
                  <td
                    style={{
                      padding: "14px 24px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 13,
                      color: "rgba(255,255,255,.75)",
                    }}
                  >
                    {order.customerName}
                  </td>
                  <td
                    style={{
                      padding: "14px 24px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 12,
                      color: "rgba(255,255,255,.5)",
                    }}
                  >
                    {order.items.length} item(s)
                  </td>
                  <td
                    style={{
                      padding: "14px 24px",
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: 13,
                      color: "#fff",
                      fontWeight: 600,
                    }}
                  >
                    ৳ {order.total.toLocaleString()}
                  </td>
                  <td style={{ padding: "14px 24px" }}>
                    <span
                      style={{
                        background: `${statusColor[order.status] ?? "#888"}20`,
                        color: statusColor[order.status] ?? "#888",
                        fontFamily: "var(--font-sans), sans-serif",
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: ".1em",
                        textTransform: "uppercase",
                        padding: "4px 10px",
                        borderRadius: 4,
                      }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "14px 24px",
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
