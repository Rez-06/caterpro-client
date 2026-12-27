"use client";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
import { useLoad } from "@/lib/useLoad";
import Button from "@/components/ui/Button";

export default function Page() {
  const [rows, reload] = useLoad("/transactions");
  const [me] = useLoad("/me");
  if (!rows || !me) return <p>Loading...</p>;
  async function refund(id) {
    if (!window.confirm("Refund this payment?")) return;
    try { await api(`/payments/${id}/refund`, { method: "POST", timeout: 30000 }); toast.success("Refunded"); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <>
      <h1 className="mb-4 text-4xl">Payments</h1>
      <p className="mb-4">Received: BDT {rows.filter((t) => t.status === "Paid").reduce((n, t) => n + t.amount, 0)}</p>
      {rows.length === 0 && <p>No transactions yet.</p>}
      {rows.map((t) => (
        <details key={t._id} className="border-b border-base-300 py-3 text-sm">
          <summary>{t.customerName} to {t.managerName}, BDT {t.amount}, {t.method}, {t.status}</summary>
          <p className="my-2 break-all text-muted">ID: {t.transactionId || "not issued"}, {new Date(t.createdAt).toLocaleString()}</p>
          {me.role === "admin" && t.status === "Paid" && <Button variant="secondary" onClick={() => refund(t._id)}>Refund</Button>}
        </details>
      ))}
    </>
  );
}
