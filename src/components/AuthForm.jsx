"use client";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/client";

export default function AuthForm({ register }) {
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const { name, email, password, phone, image } = Object.fromEntries(new FormData(e.target));
    const { error } = register
      ? await authClient.signUp.email({ name, email, password, phone, image: image || undefined })
      : await authClient.signIn.email({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message || "Something went wrong");
    toast.success(register ? "Account created" : "Logged in");
    window.location.assign("/dashboard");
  }
  const field = (name, label, type = "text", extra = {}) => (
    <input name={name} type={type} placeholder={label} aria-label={label} required className="input w-full rounded-xl" {...extra} />
  );
  return (
    <section className="shell py-16">
      <div className="glass mx-auto max-w-md rounded-3xl p-8">
        <h1 className="text-3xl font-semibold">{register ? "Create account" : "Welcome back"}</h1>
        <form onSubmit={submit} className="mt-6 space-y-3">
          {register && field("name", "Full name")}
          {field("email", "Email", "email")}
          {field("password", "Password (8+ characters)", "password", { minLength: 8 })}
          {register && field("phone", "Phone number", "tel")}
          {register && field("image", "Profile image URL (optional)", "url", { required: false })}
          <button disabled={busy} className="btn btn-primary w-full rounded-full">{busy ? "Please wait..." : register ? "Register" : "Login"}</button>
        </form>
        <button onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })} className="btn mt-3 w-full rounded-full">Continue with Google</button>
        <p className="mt-5 text-sm">{register ? "Have an account? " : "New here? "}<Link className="text-primary" href={register ? "/login" : "/register"}>{register ? "Login" : "Register"}</Link></p>
      </div>
    </section>
  );
}
