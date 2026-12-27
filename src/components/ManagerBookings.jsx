"use client";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
import { useLoad } from "@/lib/useLoad";
import Button from "./ui/Button";

const next = { Confirmed: "Preparation", Preparation: "In Progress", "In Progress": "Completed" };

export default function ManagerBookings({ events }) {
  const [rows, reload] = useLoad("/bookings");
  if (!rows) return <p>Loading...</p>;
  const list = rows.filter((b) => (events ? b.status === "Completed" || next[b.status] : b.status === "Pending"));
  async function move(id, status) {
    if (!window.confirm(`Change status to ${status}?`)) return;
    try { await api(`/bookings/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }); toast.success(status); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <>
      <h1 className="mb-4 text-4xl">{events ? "Events" : "Booking requests"}</h1>
      {list.length === 0 && <p>Nothing here yet.</p>}
      {list.map((b) => (
        <div key={b._id} className="mb-4 border border-base-300 p-4 text-sm">
          <p className="font-medium">{b.customerName}: {b.eventType} ({b.status})</p>
          <p>{new Date(b.eventDate).toLocaleDateString()}, {b.location}, {b.guests} guests</p>
          <p>{b.package.name}, total BDT {b.total}, payment {b.paymentStatus}</p>
          <details className="my-2"><summary>Details</summary><p>BDT {b.package.price} per head. {b.notes}</p>{b.package.menu.map((m, i) => <p key={i}>{m.name}</p>)}</details>
          <div className="flex gap-3">
            {b.status === "Pending" && <><Button onClick={() => move(b._id, "Confirmed")}>Accept</Button><Button variant="secondary" onClick={() => move(b._id, "Rejected")}>Reject</Button></>}
            {next[b.status] && <Button onClick={() => move(b._id, next[b.status])}>Mark {next[b.status]}</Button>}
          </div>
        </div>
      ))}
    </>
  );
}
