"use client";
import PageLoader from "@/components/PageLoader";
import { use, useEffect, useState } from "react";
import { api } from "@/lib/client";
import Button from "@/components/ui/Button";

export default function Page({ params }) {
  const { id } = use(params);
  const [p, setP] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api(`/packages/${id}`).then(setP).catch((e) => setError(e.message)); }, [id]);
  if (error) return <div className="p-20 text-center"><p role="alert" className="mb-6">{error}</p><Button href="/packages">Back to packages</Button></div>;
  if (!p) return <PageLoader />;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <img src={p.image} alt={p.name} className="h-80 w-full object-cover" />
      {p.gallery?.length > 0 && <div className="mt-3 grid grid-cols-3 gap-3">{p.gallery.map((g) => <img key={g} src={g} alt={p.name} className="h-32 w-full object-cover" />)}</div>}<p className="mt-8 text-sm text-muted">{p.categoryName}</p><h1 className="text-5xl">{p.name}</h1>
      <p className="mt-3 text-muted">{p.description}</p>
      <p className="my-5 tabular-nums">BDT {p.price} per head, minimum {p.minGuests} guests</p>
      <Button href={`/packages/${id}/book`}>Book this package</Button>
      <h2 className="mt-12 text-3xl">The menu</h2>
      <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
        {p.menu.map((m, i) => (
          <li key={i} className="flex gap-4 border-t border-base-300 py-4">
            {m.image && <img src={m.image} alt={m.name} className="h-16 w-16 object-cover" />}
            <div><p className="font-medium">{m.name}</p><p className="text-sm text-muted">{m.category}. {m.description}</p></div>
          </li>
        ))}
      </ul>
      {p.info && <p className="mt-8">{p.info}</p>}
      <h2 className="mt-12 text-3xl">Your caterer</h2>
      <p>{p.manager.name}</p><p className="text-sm text-muted">{p.manager.phone} {p.manager.address}</p>
    </section>
  );
}


