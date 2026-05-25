"use client";
import { useRouter } from "next/navigation";

export default function DeleteProductButton({ id }: { id: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      style={{
        background: "none",
        border: "none",
        fontFamily: "var(--font-sans), sans-serif",
        fontSize: 11,
        color: "#e5202e",
        cursor: "pointer",
        padding: 0,
      }}
    >
      Delete
    </button>
  );
}
