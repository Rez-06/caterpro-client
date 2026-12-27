"use client";
import PageLoader from "@/components/PageLoader";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/client";
import { useLoad } from "@/lib/useLoad";
import Button from "./ui/Button";

export default function People({ role }) {
  const [search, setSearch] = useState("");
  const [rows, reload] = useLoad(`/users?role=${role}&search=${encodeURIComponent(search)}`);
  const [detail, setDetail] = useState(null);
  async function change(id, body) {
    if (!window.confirm("Apply this change?")) return;
    try { await api(`/users/${id}`, { method: "PATCH", body: JSON.stringify(body) }); toast.success("Updated"); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <>
      <h1 className="mb-4 text-4xl capitalize">{role}s</h1>
      {role === "manager" && <p className="mb-3 text-sm">To add a manager, open Customers and choose Make manager.</p>}
      <input aria-label="Search by name or email" placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} className="mb-4 w-full max-w-sm border border-base-content/30 p-2" />
      {!rows ? <PageLoader /> : rows.length === 0 ? <p>No one found.</p> : rows.map((u) => (
        <div key={u._id} className="border-b border-base-300 py-4 text-sm">
          <p className="font-medium">{u.name} {u.active === false && "(deactivated)"}</p><p className="mb-2 text-muted">{u.email}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => api(`/users/${u._id}`).then(setDetail).catch((e) => toast.error(e.message))}>View</Button>
            {role === "customer" ? <><Button onClick={() => change(u._id, { role: "manager" })}>Make manager</Button><Button variant="secondary" onClick={() => change(u._id, { role: "admin" })}>Make admin</Button></>
              : <Button onClick={() => change(u._id, { active: u.active === false })}>{u.active === false ? "Activate" : "Deactivate"}</Button>}
          </div>
          {detail?.user._id === u._id && <div className="mt-3 bg-base-200 p-3">
            <p>Phone: {detail.user.phone || "not set"}. Business: {detail.user.businessName || "not set"}</p>
            <p>Packages: {detail.packages.map((p) => p.name).join(", ") || "none"}</p>
            {detail.bookings.map((b) => <p key={b._id}>{b.package.name}, {b.status}, BDT {b.total}</p>)}
          </div>}
        </div>
      ))}
    </>
  );
}

