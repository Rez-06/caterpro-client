"use client";
import PageLoader from "@/components/PageLoader";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api, authClient } from "@/lib/client";
import Button from "@/components/ui/Button";

const box = "w-full border border-base-content/30 bg-base-100 p-3 text-sm";

export default function Page({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const [p, setP] = useState(null);
  const [guests, setGuests] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { api(`/packages/${id}`).then(setP).catch((e) => toast.error(e.message)); }, [id]);
  useEffect(() => { if (!isPending && !data) router.replace("/login"); }, [isPending, data, router]);
  if (!p || !data) return <PageLoader />;
  if ((data.user.role || "customer") !== "customer") return <p className="p-20 text-center">Only customer accounts can book.</p>;
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const form = Object.fromEntries(new FormData(e.target));
    try {
      await api("/bookings", { method: "POST", body: JSON.stringify({ ...form, packageId: id, guests: Number(guests) }) });
      toast.success("Booking request sent");
      router.push("/dashboard");
    } catch (err) { toast.error(err.message); setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="mx-auto max-w-lg space-y-3 px-5 py-16">
      <h1 className="text-4xl">Book {p.name}</h1>
      <input className={box} name="eventType" aria-label="Event type" placeholder="Event type" required />
      <input className={box} name="eventDate" type="date" aria-label="Event date" required />
      <input className={box} name="location" aria-label="Location" placeholder="Location" required />
      <input className={box} type="number" min={p.minGuests} max="10000" aria-label="Guests" placeholder={`Guests (minimum ${p.minGuests})`} value={guests} onChange={(e) => setGuests(e.target.value)} required />
      <textarea className={box} name="notes" aria-label="Special requirements" placeholder="Special requirements" />
      <p className="tabular-nums">Estimated total: BDT {p.price * Number(guests)}</p>
      <Button type="submit" disabled={busy} className="w-full">{busy ? "Sending..." : "Send request"}</Button>
    </form>
  );
}

