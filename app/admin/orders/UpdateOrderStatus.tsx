"use client";
import { useRouter } from "next/navigation";

const STATUSES = ["pending", "processing", "completed", "cancelled"];

const colors: Record<string, string> = {
  pending: "#f59e0b",
  processing: "#3b82f6",
  completed: "#22c55e",
  cancelled: "#e5202e",
};

export default function UpdateOrderStatus({
  id,
  current,
}: {
  id: string;
  current: string;
}) {
  const router = useRouter();

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: e.target.value }),
    });
    router.refresh();
  }

  return (
    <select
      defaultValue={current}
      onChange={handleChange}
      style={{
        background: `${colors[current] ?? "#888"}20`,
        color: colors[current] ?? "#888",
        border: "none",
        padding: "4px 10px",
        borderRadius: 4,
        fontFamily: "var(--font-sans), sans-serif",
        fontSize: 11,
        fontWeight: 600,
        cursor: "pointer",
        outline: "none",
      }}
    >
      {STATUSES.map((s) => (
        <option
          key={s}
          value={s}
          style={{ background: "#141414", color: "#fff" }}
        >
          {s}
        </option>
      ))}
    </select>
  );
}
