"use client";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/client";
import { samplePackages } from "@/data/catering";
import Button from "./ui/Button";

function Card({ p }) {
  const menu = useRef(null);
  return (
    <article className="flex flex-col rounded-sm border border-base-content/20 bg-base-200 p-6">
      {p.isSampleData && <p className="text-xs text-muted">Sample menu</p>}
      <h3 className="font-display text-3xl font-semibold">{p.name}</h3>
      <p className="mt-2 text-sm tabular-nums text-muted">{p.minGuests}{p.maxGuests ? ` to ${p.maxGuests}` : " or more"} guests</p>
      <ul className="my-5 border-y border-accent/50 py-4 text-sm">{p.menu.slice(0, 3).map((m) => <li key={m.name}>{m.name}</li>)}</ul>
      <p className="mb-5 mt-auto tabular-nums">BDT {p.price} per head</p>
      <Button variant="secondary" onClick={() => menu.current.showModal()}>View menu</Button>
      <dialog ref={menu} aria-label={`${p.name} menu`} className="m-auto w-[min(90vw,26rem)] border border-accent bg-base-100 p-8 backdrop:bg-black/60">
        <h3 className="font-display text-2xl">{p.name}</h3>
        <ul className="my-4">{p.menu.map((m) => <li key={m.name}>{m.name}</li>)}</ul>
        <form method="dialog"><Button type="submit">Close</Button></form>
      </dialog>
    </article>
  );
}

export default function Featured() {
  const [items, setItems] = useState(null);
  useEffect(() => { api("/packages?limit=3").then((r) => setItems(r.items.length ? r.items : samplePackages)).catch(() => setItems(samplePackages)); }, []);
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="mb-8 text-4xl">Featured packages</h2>
      <div className="grid gap-6 md:grid-cols-3">{items ? items.map((p) => <Card key={p._id} p={p} />) : [1, 2, 3].map((n) => <div key={n} className="h-96 animate-pulse bg-base-200" />)}</div>
      <Button variant="link" href="/packages" className="mt-8">See all packages</Button>
    </section>
  );
}
