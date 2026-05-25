"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { SessionProvider } from "next-auth/react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "⊞" },
  { href: "/admin/products", label: "Products", icon: "📦" },
  { href: "/admin/orders", label: "Orders", icon: "🛍️" },
];

function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 240,
        background: "#0a0a0a",
        borderRight: "1px solid #1e1e1e",
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        zIndex: 10,
      }}
    >
      <div style={{ padding: "28px 24px", borderBottom: "1px solid #1e1e1e" }}>
        <span
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: 22,
            fontWeight: 400,
            letterSpacing: ".22em",
            color: "var(--gold)",
          }}
        >
          AURLEN
        </span>
        <div
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 9,
            letterSpacing: ".2em",
            color: "rgba(255,255,255,.35)",
            marginTop: 2,
            textTransform: "uppercase",
          }}
        >
          Admin Panel
        </div>
      </div>

      <nav
        style={{
          flex: 1,
          padding: "16px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 12px",
                borderRadius: 6,
                background: active ? "rgba(201,168,76,.15)" : "transparent",
                color: active ? "var(--gold)" : "rgba(255,255,255,.55)",
                textDecoration: "none",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 13,
                fontWeight: active ? 600 : 400,
                transition: "all .2s",
                borderLeft: active
                  ? "2px solid var(--gold)"
                  : "2px solid transparent",
              }}
            >
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: "16px 24px", borderTop: "1px solid #1e1e1e" }}>
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "rgba(255,255,255,.4)",
            textDecoration: "none",
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 12,
            marginBottom: 12,
          }}
        >
          ← View Store
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          style={{
            width: "100%",
            background: "transparent",
            border: "1px solid #2a2a2a",
            color: "rgba(255,255,255,.4)",
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <div
        style={{ display: "flex", minHeight: "100vh", background: "#0a0a0a" }}
      >
        <AdminSidebar />
        <main
          style={{
            marginLeft: 240,
            flex: 1,
            padding: "32px 40px",
            minHeight: "100vh",
          }}
        >
          {children}
        </main>
      </div>
    </SessionProvider>
  );
}
