"use client";
import { useRef, useState } from "react";
import toast from "react-hot-toast";

export default function ImageField({ label, name, value, defaultValue = "", onChange, required }) {
  const [own, setOwn] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const latest = useRef(onChange);
  latest.current = onChange;
  const url = value ?? own;
  const set = (v) => { setOwn(v); latest.current?.(v); };
  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    setBusy(true);
    const body = new FormData();
    body.append("image", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      set(data.url);
    } catch (err) { toast.error(err.message || "Upload failed"); }
    setBusy(false);
  }
  return (
    <div className="space-y-2 text-sm">
      <p>{label}</p>
      {url && <img src={url} alt="" className="h-24 w-36 object-cover" />}
      <label className="inline-flex h-11 cursor-pointer items-center rounded-[2px] border border-base-content/30 px-7 text-[11px] font-medium uppercase tracking-[0.12em] hover:border-base-content hover:bg-base-content/5 focus-within:outline-2 focus-within:outline-accent">
        {busy ? "Uploading..." : url ? "Change photo" : "Choose photo"}
        <input type="file" accept="image/*" onChange={upload} disabled={busy} aria-label={`Upload ${label}`} className="sr-only" />
      </label>
      <input type="url" name={name} value={url} required={required} onChange={(e) => set(e.target.value)} placeholder="or paste an image link" aria-label={`${label} link`} className="w-full border border-base-content/30 p-2" />
      
    </div>
  );
}

