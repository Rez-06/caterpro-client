"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";
import PackageCard from "./PackageCard";

export default function Featured() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([api("/packages?limit=3"), api("/categories")])
      .then(([p, categories]) => setData({ items: p.items, categories }))
      .catch((e) => setError(e.message));
  }, []);
  if (error) return <p role="alert" className="shell py-16">{error}</p>;
  if (!data) return <div className="shell py-16"><div className="skeleton h-80 w-full rounded-3xl" /></div>;
  return (
    <section className="shell py-16">
      <h2 className="text-4xl font-semibold">Featured packages</h2>
      {data.items.length === 0 && <p className="mt-4">No packages yet. Please check back soon.</p>}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {data.items.map((p) => <PackageCard key={p._id} item={p} category={data.categories.find((c) => c._id === p.categoryId)?.name} />)}
      </div>
      <Link href="/packages" className="btn mt-8 rounded-full">See all packages</Link>
      <h2 className="mt-20 text-4xl font-semibold">Popular categories</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-5">
        {data.categories.map((c) => (
          <Link key={c._id} href={`/packages?category=${c._id}`} className="glass rounded-3xl p-5 font-semibold">{c.name}</Link>
        ))}
      </div>
    </section>
  );
}
