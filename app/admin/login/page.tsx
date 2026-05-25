"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (res?.ok) {
      router.push("/admin");
    } else {
      setError("Invalid email or password.");
    }
    setLoading(false);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 400,
          padding: "48px 40px",
          background: "#141414",
          border: "1px solid #2a2a2a",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div
            style={{
              fontFamily: "var(--font-serif), Georgia, serif",
              fontSize: 32,
              fontWeight: 400,
              letterSpacing: ".22em",
              color: "var(--gold)",
            }}
          >
            AURLEN
          </div>
          <div
            style={{
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 10,
              letterSpacing: ".2em",
              color: "rgba(255,255,255,.35)",
              marginTop: 4,
              textTransform: "uppercase",
            }}
          >
            Admin Panel
          </div>
          <div
            style={{
              width: 40,
              height: 1,
              background: "var(--gold)",
              margin: "16px auto 0",
            }}
          />
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <div>
            <label
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.45)",
                display: "block",
                marginBottom: 8,
              }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                padding: "12px 16px",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 13,
                color: "#fff",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
          <div>
            <label
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.45)",
                display: "block",
                marginBottom: 8,
              }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                padding: "12px 16px",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 13,
                color: "#fff",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
          {error && (
            <p
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 12,
                color: "#e5202e",
              }}
            >
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            style={{
              background: "var(--gold)",
              color: "#0a0a0a",
              border: "none",
              padding: "14px",
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              cursor: "pointer",
              marginTop: 8,
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
