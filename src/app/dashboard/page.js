"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient, api } from "@/lib/client";

export default function Dashboard() {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");
  const userId = data?.user.id;

  useEffect(() => {
    if (isPending) return;
    if (!userId) return router.replace("/login");
    api("/me").then(setMe).catch((e) => setError(e.message));
  }, [isPending, userId, router]);

  return (
    <section className="shell py-16">
      <div className="border border-base-300 bg-base-200 p-8">
        {error ? <p role="alert">{error}</p> : !me ? <span className="loading loading-spinner" /> : (
          <><h1 className="text-3xl font-semibold">Hello, {me.name}</h1><p className="mt-2">Your role: {me.role}</p></>
        )}
      </div>
    </section>
  );
}

