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
      <input type="file" accept="image/*" onChange={upload} disabled={busy} aria-label={`Upload ${label}`} className="block w-full cursor-pointer" />
      <input type="url" name={name} value={url} required={required} onChange={(e) => set(e.target.value)} placeholder="or paste an image link" aria-label={`${label} link`} className="w-full border border-base-content/30 p-2" />
      {busy && <p role="status">Uploading...</p>}
    </div>
  );
}
