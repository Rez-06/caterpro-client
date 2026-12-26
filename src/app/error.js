"use client";
import Button from "@/components/ui/Button";
export default function Error({ reset }) {
  return <div className="p-24 text-center"><h1 className="mb-6 text-5xl">Something went wrong</h1><div className="flex justify-center gap-3"><Button onClick={reset}>Try again</Button><Button variant="secondary" href="/">Return home</Button></div></div>;
}
