"use client";
import BookingCard from "@/components/BookingCard";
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
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
      {list.map((b) => (
        <BookingCard key={b._id} b={b}>
          <p className="w-full text-sm">Customer: {b.customerName}</p>
          <details className="w-full text-sm"><summary>Menu and notes</summary><p>BDT {b.package.price} per guest. {b.notes}</p>{b.package.menu.map((m, i) => <p key={i}>{m.name}</p>)}</details>
          {b.status === "Pending" && <><Button onClick={() => move(b._id, "Confirmed")}>Accept</Button><Button variant="secondary" onClick={() => move(b._id, "Rejected")}>Reject</Button></>}
          {next[b.status] && <Button onClick={() => move(b._id, next[b.status])}>Mark {next[b.status]}</Button>}
        </BookingCard>))}
      </div>
    </>
  );
}

