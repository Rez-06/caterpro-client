"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";
import { samplePackages } from "@/data/catering";
import PackageCard from "./PackageCard";
import Button from "./ui/Button";

export default function Featured() {
  const [items, setItems] = useState(null);
  const [cats, setCats] = useState([]);
  useEffect(() => {
    api("/packages?limit=3").then((r) => setItems(r.items.length ? r.items : samplePackages)).catch(() => setItems(samplePackages));
    api("/categories").then(setCats).catch(() => {});
  }, []);
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="mb-8 text-4xl">Featured packages</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {items ? items.map((p) => (
          <PackageCard key={p._id} p={p} category={cats.find((c) => c._id === p.categoryId)?.name}>
            <Button variant="secondary" href={p.isSampleData ? "/packages" : `/packages/${p._id}`}>View menu</Button>
          </PackageCard>
        )) : [1, 2, 3].map((n) => <div key={n} className="h-96 animate-pulse bg-base-200" />)}
      </div>
      <Button variant="link" href="/packages" className="mt-8">See all packages</Button>
    </section>
  );
}
