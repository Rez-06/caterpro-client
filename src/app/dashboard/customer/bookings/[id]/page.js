"use client";
import PageLoader from "@/components/PageLoader";
import { use, useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
import Button from "@/components/ui/Button";

const track = ["Pending", "Confirmed", "Preparation", "In Progress", "Completed"];

export default function Page({ params }) {
  const { id } = use(params);
  const [b, setB] = useState(null);
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const load = useCallback(() => api(`/bookings/${id}`).then(setB).catch((e) => toast.error(e.message)), [id]);
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (!sessionId) { load(); return; }
    api("/payments/verify", { method: "POST", body: JSON.stringify({ sessionId }) })
      .then((r) => r.paid && toast.success("Payment successful", { id: "paid" }))
      .catch((e) => toast.error(e.message)).finally(load);
  }, [load]);
  async function send(path, method, body, done) {
    setBusy(true);
    try {
      const r = await api(path, { method, body: JSON.stringify(body) });
      if (r.url) return window.location.assign(r.url);
      toast.success(done); await load();
    } catch (e) { toast.error(e.message); }
    setBusy(false); setAsking(false);
  }
  if (!b) return <PageLoader />;
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl">{b.package.name}</h1>
      <p className="mt-2 text-muted">{b.eventType} at {b.location}, {new Date(b.eventDate).toLocaleDateString()}</p>
      {track.includes(b.status)
        ? <ol className="my-6 flex flex-wrap gap-2 text-xs">{track.map((s, i) => <li key={s} className={`border-t-2 pt-2 pr-3 ${i <= track.indexOf(b.status) ? "border-primary" : "border-base-300 text-muted"}`}>{s}</li>)}</ol>
        : <p className="my-6">{b.status}</p>}
      <p className="tabular-nums">{b.guests} guests x BDT {b.package.price} = <b>BDT {b.total}</b></p>
      <p>Payment: {b.paymentStatus}</p>
      {b.notes && <p className="mt-2">Instructions: {b.notes}</p>}
      <h2 className="mb-2 mt-8 text-2xl">Menu</h2>
      <ul>{b.package.menu.map((m, i) => <li key={i} className="border-b border-base-300 py-2 text-sm">{m.name}</li>)}</ul>
      <div className="mt-8 flex gap-3">
        {b.status === "Completed" && b.paymentStatus === "Pending" && <Button disabled={busy} onClick={() => send(`/payments/${id}/checkout`, "POST", {})}>Pay BDT {b.total}</Button>}
        {b.status === "Pending" && !asking && <Button variant="secondary" onClick={() => setAsking(true)}>Cancel booking</Button>}
        {asking && <><Button disabled={busy} onClick={() => send(`/bookings/${id}/status`, "PATCH", { status: "Cancelled" }, "Booking cancelled")}>Yes, cancel it</Button><Button variant="secondary" onClick={() => setAsking(false)}>Keep it</Button></>}
      </div>
      {b.status === "Completed" && (
        <form className="mt-8 space-y-3" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.target); send(`/reviews/${id}`, "POST", { rating: Number(f.get("rating")), comment: f.get("comment") }, "Review saved"); }}>
          <h2 className="text-2xl">Your review</h2>
          <input name="rating" type="number" min="1" max="5" required aria-label="Rating out of 5" placeholder="Rating 1 to 5" className="border border-base-content/30 p-2" />
          <textarea name="comment" required aria-label="Review" className="block w-full border border-base-content/30 p-3" />
          <Button type="submit" disabled={busy}>Submit review</Button>
        </form>
      )}
    </div>
  );
}


