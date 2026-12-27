"use client";
import PageLoader from "@/components/PageLoader";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/client";

export default function Page() {
  const { data } = authClient.useSession();
  const router = useRouter();
  useEffect(() => { if (data) router.replace(`/dashboard/${data.user.role || "customer"}`); }, [data, router]);
  return <PageLoader />;
}

