"use client";
import PageLoader from "@/components/PageLoader";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
import { useLoad } from "@/lib/useLoad";
import Button from "@/components/ui/Button";
import ImageField from "@/components/ImageField";

const box = "w-full border border-base-content/30 p-2 text-sm";
const dish = { name: "", description: "", category: "Main Course", image: "" };
const blank = { name: "", description: "", categoryId: "", image: "", price: "", minGuests: "", info: "", available: true, menu: [dish] };

export default function Page() {
  const [list, reload] = useLoad("/manage/packages");
  const [cats] = useLoad("/categories");
  const [f, setF] = useState(null);
  const [remove, setRemove] = useState("");
  if (!list || !cats) return <PageLoader />;
  const set = (k, v) => setF({ ...f, [k]: v });
  const setDish = (i, k, v) => set("menu", f.menu.map((m, n) => (n === i ? { ...m, [k]: v } : m)));
  async function run(path, method, body) {
    try {
      await api(path, { method, body: body && JSON.stringify(body) });
      toast.success("Done"); setF(null); setRemove(""); reload();
    } catch (e) { toast.error(e.message); }
  }
  const save = (e) => { e.preventDefault(); run(f._id ? `/manage/packages/${f._id}` : "/manage/packages", f._id ? "PUT" : "POST", { ...f, gallery: (f.gallery || []).filter(Boolean), price: Number(f.price), minGuests: Number(f.minGuests) }); };
  const input = (k, label, type = "text") => <input className={box} type={type} required min="1" aria-label={label} placeholder={label} value={f[k]} onChange={(e) => set(k, e.target.value)} />;
  if (f) return (
    <form onSubmit={save} className="max-w-2xl space-y-3">
      <h1 className="text-4xl">{f._id ? "Edit package" : "New package"}</h1>
      {input("name", "Package name")}{input("description", "Description")}<ImageField label="Package image" required value={f.image} onChange={(v) => set("image", v)} />{[0, 1].map((i) => <ImageField key={i} label={`Extra photo ${i + 1} (optional)`} value={f.gallery?.[i] || ""} onChange={(v) => { const g = [...(f.gallery || ["", ""])]; g[i] = v; set("gallery", g); }} />)}{input("price", "Price per head", "number")}{input("minGuests", "Minimum guests", "number")}
      <select className={box} required aria-label="Category" value={f.categoryId} onChange={(e) => set("categoryId", e.target.value)}><option value="">Choose a category</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
      <textarea className={box} aria-label="Additional information" placeholder="Additional information" value={f.info} onChange={(e) => set("info", e.target.value)} />
      <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.available} onChange={(e) => set("available", e.target.checked)} /> Available to customers</label>
      <h2 className="text-2xl">Menu items</h2>
      {f.menu.map((m, i) => (
        <fieldset key={i} className="space-y-2 border border-base-300 p-3">
          <input className={box} required placeholder="Item name" aria-label="Item name" value={m.name} onChange={(e) => setDish(i, "name", e.target.value)} />
          <input className={box} required placeholder="Short description" aria-label="Short description" value={m.description} onChange={(e) => setDish(i, "description", e.target.value)} />
          <ImageField label="Item image (optional)" value={m.image} onChange={(v) => setDish(i, "image", v)} />
          <select className={box} aria-label="Food category" value={m.category} onChange={(e) => setDish(i, "category", e.target.value)}>{["Appetizer", "Main Course", "Dessert", "Beverage"].map((c) => <option key={c}>{c}</option>)}</select>
          {f.menu.length > 1 && <Button variant="link" onClick={() => set("menu", f.menu.filter((_, n) => n !== i))}>Remove item</Button>}
        </fieldset>
      ))}
      <Button variant="secondary" onClick={() => set("menu", [...f.menu, dish])}>Add item</Button>
      <div className="flex gap-3"><Button type="submit">Save package</Button><Button variant="secondary" onClick={() => setF(null)}>Cancel</Button></div>
    </form>
  );
  return (
    <>
      <h1 className="mb-4 text-4xl">Packages</h1>
      <Button onClick={() => setF(blank)}>Create package</Button>
      {list.length === 0 && <p className="mt-6">You have no packages yet.</p>}
      {list.map((p) => (
        <div key={p._id} className="mt-4 border border-base-300 p-4">
          <p className="font-medium">{p.name}</p><p className="text-sm text-muted">BDT {p.price}, {p.available ? "available" : "hidden"}</p>
          <details className="my-2 text-sm"><summary>Menu ({p.menu.length})</summary>{p.menu.map((m, i) => <p key={i}>{m.name} ({m.category})</p>)}</details>
          <div className="flex gap-3"><Button variant="secondary" onClick={() => setF({ ...blank, ...p })}>Edit</Button>
            {remove === p._id ? <Button onClick={() => run(`/manage/packages/${p._id}`, "DELETE")}>Confirm delete</Button> : <Button variant="secondary" onClick={() => setRemove(p._id)}>Delete</Button>}</div>
        </div>
      ))}
    </>
  );
}




