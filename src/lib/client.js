import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [jwtClient(), inferAdditionalFields({ user: { role: { type: "string", input: false }, phone: { type: "string", required: false } } })],
});

export async function api(path, options = {}) {
  const token = await Promise.race([authClient.token().then((r) => r.data?.token).catch(() => null), new Promise((done) => setTimeout(done, 4000))]);
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api${path}`, {
    ...options, signal: AbortSignal.timeout(options.timeout || 15000),
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || "Request failed");
  return body;
}


