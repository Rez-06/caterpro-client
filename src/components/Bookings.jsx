"use client";
import PageLoader from "@/components/PageLoader";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

export default function Bookings({ overview }) {
  const [rows, setRows] = useState(null);
  const [notes, setNotes] = useState([]);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/bookings").then(setRows).catch((e) => setError(e.message));
    api("/me/notifications").then(setNotes).catch(() => {});
    api("/transactions").then(setHistory).catch(() => {});
  }, []);
  if (error) return <p role="alert">{error}</p>;
  if (!rows) return <PageLoader />;
  const count = (s) => rows.filter((b) => b.status === s).length;
  const paid = rows.filter((b) => b.paymentStatus === "Paid").reduce((n, b) => n + b.total, 0);
  const cards = [["Total bookings", rows.length], ["Pending", count("Pending")], ["Confirmed", count("Confirmed")], ["Completed", count("Completed")], ["Paid (BDT)", paid]];
  return (
    <>
      <h1 className="mb-6 text-4xl">{overview ? "Overview" : "My bookings"}</h1>
      {overview && <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-5">{cards.map(([l, v]) => <div key={l} className="border border-base-300 bg-base-200 p-4"><p className="text-xs text-muted">{l}</p><p className="text-2xl tabular-nums">{v}</p></div>)}</div>}
      {rows.length === 0 ? <p>You haven't booked anything yet. <Link className="underline" href="/packages">Explore packages</Link></p> : (
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead><tr>{["Package", "Date", "Guests", "Total", "Payment", "Status"].map((h) => <th key={h} className="border-b border-accent p-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>{(overview ? rows.slice(0, 5) : rows).map((b) => (
              <tr key={b._id} className="border-b border-base-300">
                <td className="p-3"><Link className="underline" href={`/dashboard/customer/bookings/${b._id}`}>{b.package.name}</Link></td>
                <td className="p-3">{new Date(b.eventDate).toLocaleDateString()}</td><td className="p-3">{b.guests}</td><td className="p-3">{b.total}</td>
                <td className="p-3">{b.paymentStatus}</td><td className="p-3">{b.status}</td>
              </tr>))}</tbody>
          </table>
        </div>
      )}
      {overview && notes.length > 0 && <><h2 className="mb-3 mt-10 text-2xl">Notifications</h2>{notes.slice(0, 5).map((n) => <p key={n._id} className="border-b border-base-300 py-2 text-sm">{n.message}</p>)}</>}
      {!overview && history.length > 0 && <><h2 className="mb-3 mt-10 text-2xl">Payment history</h2>{history.map((t) => <p key={t._id} className="border-b border-base-300 py-2 text-sm">BDT {t.amount}, {t.status}, {new Date(t.createdAt).toLocaleDateString()}</p>)}</>}
    </>
  );
}

