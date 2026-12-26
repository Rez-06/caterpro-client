"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";
import Button from "./ui/Button";

const empty = { search: "", category: "", min: "", max: "", sort: "" };
const box = "h-11 w-full border border-base-content/30 bg-base-100 px-3 text-sm";

export default function PackageBrowser({ category }) {
  const [f, setF] = useState({ ...empty, category });
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [cats, setCats] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => { api("/categories").then(setCats).catch(() => {}); }, []);
  useEffect(() => {
    let live = true;
    const t = setTimeout(() => {
      api(`/packages?${new URLSearchParams({ ...f, page })}`)
        .then((d) => { if (live) { setData(d); setError(""); } })
        .catch((e) => live && setError(e.message));
    }, 300);
    return () => { live = false; clearTimeout(t); };
  }, [f, page]);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setPage(1); };
  const input = (k, label, type = "text") => <input className={box} type={type} min="0" aria-label={label} placeholder={label} value={f[k]} onChange={set(k)} />;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-5xl">Catering packages</h1>
      <div className="mt-8 grid gap-3 md:grid-cols-5">
        {input("search", "Search by name")}
        <select className={box} aria-label="Category" value={f.category} onChange={set("category")}>
          <option value="">All categories</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        {input("min", "Min price", "number")}{input("max", "Max price", "number")}
        <select className={box} aria-label="Sort" value={f.sort} onChange={set("sort")}>
          <option value="">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option>
        </select>
      </div>
      <div className="my-6 flex items-center justify-between text-sm">
        <p>{data ? `${data.total} packages` : error ? "" : "Loading..."}</p>
        <Button variant="link" onClick={() => { setF(empty); setPage(1); }}>Clear filters</Button>
      </div>
      {error && <p role="alert">{error}</p>}
      {data && data.total === 0 && <p>Nothing matches these filters.</p>}
      <div className="grid gap-6 md:grid-cols-3">
        {data?.items.map((p) => (
          <article key={p._id} className="flex flex-col border border-base-content/20 bg-base-200">
            <img src={p.image} alt={p.name} className="h-52 w-full object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-3xl">{p.name}</h2>
              <p className="line-clamp-2 text-sm text-muted">{p.description}</p>
              <p className="mt-3 text-sm">{cats.find((c) => c._id === p.categoryId)?.name}</p>
              <p className="mb-4 mt-auto pt-3 tabular-nums">BDT {p.price} per head, min {p.minGuests}</p>
              <Button href={`/packages/${p._id}`}>View details</Button>
            </div>
          </article>
        ))}
      </div>
      {data?.pages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-4">
          <Button variant="secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
          <span className="text-sm">{page} / {data.pages}</span>
          <Button variant="secondary" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
      )}
    </section>
  );
}

