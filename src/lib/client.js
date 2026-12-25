import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [jwtClient(), inferAdditionalFields({ user: { role: { type: "string", input: false }, phone: { type: "string", required: false } } })],
});

export async function api(path, options = {}) {
  const { data } = await authClient.token();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(data?.token && { Authorization: `Bearer ${data.token}` }) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || "Request failed");
  return body;
}
