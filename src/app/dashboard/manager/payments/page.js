"use client";
import PageLoader from "@/components/PageLoader";
import { useLoad } from "@/lib/useLoad";
import { Stats } from "@/components/Charts";

export default function Page() {
  const [rows] = useLoad("/transactions");
  const [s] = useLoad("/stats");
  if (!rows || !s) return <PageLoader />;
  return (
    <>
      <h1 className="text-4xl">Payments</h1>
      <Stats cards={[["Received (BDT)", rows.filter((t) => t.status === "Paid").reduce((n, t) => n + t.amount, 0)], ["Pending (BDT)", s.awaiting.reduce((n, b) => n + b.total, 0)]]} />
      <h2 className="mb-2 text-2xl">Awaiting payment</h2>
      {s.awaiting.map((b) => <p key={b._id} className="border-b border-base-300 py-2 text-sm">{b.customerName}, {b.package.name}, BDT {b.total}</p>)}
      <h2 className="mb-2 mt-8 text-2xl">Transactions</h2>
      {rows.length === 0 && <p>No transactions yet.</p>}
      {rows.map((t) => (
        <details key={t._id} className="border-b border-base-300 py-2 text-sm">
          <summary>{t.customerName}, BDT {t.amount}, {t.method}, {t.status}</summary>
          <p className="break-all text-muted">ID: {t.transactionId || "not issued"}, {new Date(t.createdAt).toLocaleString()}</p>
        </details>
      ))}
    </>
  );
}

