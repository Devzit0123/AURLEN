"use client";
import { useEffect } from "react";

export default function SearchOverlay() {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const el = document.getElementById("search-overlay");
        if (el) el.style.display = "none";
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <div
      id="search-overlay"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.85)",
        zIndex: 200,
        display: "none",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: 120,
      }}
    >
      <button
        onClick={() => {
          const el = document.getElementById("search-overlay");
          if (el) el.style.display = "none";
        }}
        style={{
          position: "absolute",
          top: 28,
          right: 40,
          background: "none",
          border: "none",
          color: "#fff",
          fontSize: 32,
          cursor: "pointer",
        }}
      >
        ×
      </button>
      <div style={{ width: "100%", maxWidth: 600, padding: "0 20px" }}>
        <input
          type="text"
          placeholder="Search products..."
          autoFocus
          style={{
            width: "100%",
            background: "none",
            border: "none",
            borderBottom: "1px solid rgba(255,255,255,.3)",
            padding: "16px 0",
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: 32,
            fontWeight: 300,
            color: "#fff",
            outline: "none",
            letterSpacing: ".05em",
          }}
        />
        <div
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 11,
            color: "rgba(255,255,255,.35)",
            letterSpacing: ".12em",
            marginTop: 12,
          }}
        >
          Press ESC to close
        </div>
      </div>
    </div>
  );
}
