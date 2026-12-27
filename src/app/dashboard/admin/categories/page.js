"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
import { useLoad } from "@/lib/useLoad";
import Button from "@/components/ui/Button";
import ImageField from "@/components/ImageField";

const blank = { name: "", description: "", image: "" };

export default function Page() {
  const [rows, reload] = useLoad("/categories");
  const [f, setF] = useState(blank);
  async function run(path, method, body) {
    try { await api(path, { method, body: body && JSON.stringify(body) }); toast.success("Done"); setF(blank); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <>
      <h1 className="mb-4 text-4xl">Categories</h1>
      <form className="max-w-md space-y-2" onSubmit={(e) => { e.preventDefault(); run(f._id ? `/categories/${f._id}` : "/categories", f._id ? "PUT" : "POST", f); }}>
        {[["name", "Name"], ["description", "Description"]].map(([k, l]) => <input key={k} required type={k === "image" ? "url" : "text"} aria-label={l} placeholder={l} value={f[k] || ""} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="w-full border border-base-content/30 p-2" />)}
        <ImageField label="Category image" required value={f.image} onChange={(v) => setF({ ...f, image: v })} /><div className="flex gap-2"><Button type="submit">{f._id ? "Update" : "Add category"}</Button>{f._id && <Button variant="secondary" onClick={() => setF(blank)}>Cancel</Button>}</div>
      </form>
      {rows?.map((c) => (
        <div key={c._id} className="mt-4 flex items-center justify-between gap-3 border-b border-base-300 pb-3">
          <p>{c.name}</p>
          <div className="flex gap-2"><Button variant="secondary" onClick={() => setF(c)}>Edit</Button><Button variant="secondary" onClick={() => window.confirm("Delete this category?") && run(`/categories/${c._id}`, "DELETE")}>Delete</Button></div>
        </div>
      ))}
    </>
  );
}

