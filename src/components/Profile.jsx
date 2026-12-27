"use client";
import PageLoader from "@/components/PageLoader";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
import ImageField from "./ImageField";
import Button from "./ui/Button";

const base = { name: "Name", image: "Profile image URL", phone: "Phone", address: "Address" };
const business = { businessName: "Business name", businessDescription: "Business description", businessImage: "Business image URL" };

export default function Profile() {
  const [me, setMe] = useState(null);
  useEffect(() => { api("/me").then(setMe).catch((e) => toast.error(e.message)); }, []);
  if (!me) return <PageLoader />;
  async function save(e) {
    e.preventDefault();
    try {
      await api("/me", { method: "PATCH", body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
      toast.success("Profile saved");
    } catch (err) { toast.error(err.message); }
  }
  return (
    <form onSubmit={save} className="max-w-md space-y-3">
      <h1 className="text-4xl">Profile</h1>
      <p className="text-sm text-muted">{me.email}</p>
      {Object.entries(me.role === "manager" ? { ...base, ...business } : base).map(([k, label]) => (k === "image" || k === "businessImage") ? <ImageField key={k} name={k} label={label.replace(" URL", "")} defaultValue={me[k] || ""} /> : (
        <label key={k} className="block text-sm">{label}
          <input name={k} defaultValue={me[k] || ""} required={k === "name"} className="mt-1 block w-full border border-base-content/30 p-3" />
        </label>
      ))}
      <Button type="submit">Save changes</Button>
    </form>
  );
}


