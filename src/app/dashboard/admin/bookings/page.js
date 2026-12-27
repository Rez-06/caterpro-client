"use client";
import PageLoader from "@/components/PageLoader";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
import { useLoad } from "@/lib/useLoad";
import Button from "@/components/ui/Button";

const box = "border border-base-content/30 p-2 text-sm";

export default function Page() {
  const [rows, reload] = useLoad("/bookings");
  const [managers] = useLoad("/users?role=manager");
  const [f, setF] = useState({ name: "", manager: "", date: "", payment: "", status: "" });
  if (!rows || !managers) return <PageLoader />;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const select = (k, label, options) => <select className={box} aria-label={label} value={f[k]} onChange={set(k)}><option value="">{label}</option>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>;
  const list = rows.filter((b) => b.customerName.toLowerCase().includes(f.name.toLowerCase()) && (!f.manager || b.managerId === f.manager) &&
    (!f.date || b.eventDate.startsWith(f.date)) && (!f.payment || b.paymentStatus === f.payment) && (!f.status || b.status === f.status));
  async function cancel(id) {
    if (!window.confirm("Cancel this booking as fraudulent or problematic?")) return;
    try { await api(`/bookings/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: "Cancelled" }) }); toast.success("Cancelled"); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <>
      <h1 className="mb-4 text-4xl">All bookings</h1>
      <div className="mb-4 flex flex-wrap gap-2">
        <input className={box} aria-label="Customer name" placeholder="Customer name" value={f.name} onChange={set("name")} />
        {select("manager", "All managers", managers.map((m) => [m._id, m.name]))}
        <input className={box} type="date" aria-label="Event date" value={f.date} onChange={set("date")} />
        {select("payment", "Any payment", ["Pending", "Paid"].map((v) => [v, v]))}
        {select("status", "Any status", ["Pending", "Confirmed", "Preparation", "In Progress", "Completed", "Rejected", "Cancelled"].map((v) => [v, v]))}
      </div>
      {list.length === 0 && <p>No bookings match.</p>}
      {list.map((b) => (
        <details key={b._id} className="border-b border-base-300 py-3 text-sm">
          <summary>{b.customerName}, {b.package.name}, {b.status}, payment {b.paymentStatus}</summary>
          <p>{new Date(b.eventDate).toLocaleDateString()}, {b.location}, {b.guests} guests, BDT {b.total}. {b.notes}</p>
          {b.paymentStatus !== "Paid" && b.status !== "Cancelled" && <Button variant="secondary" onClick={() => cancel(b._id)}>Cancel booking</Button>}
        </details>
      ))}
    </>
  );
}

