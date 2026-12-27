import { auth } from "@/lib/auth";

export async function POST(req) {
  if (!(await auth.api.getSession({ headers: req.headers }))) return Response.json({ message: "Login required" }, { status: 401 });
  const file = (await req.formData()).get("image");
  if (!file?.type?.startsWith("image/") || file.size > 4000000) return Response.json({ message: "Choose an image under 4 MB" }, { status: 400 });
  const body = new FormData();
  body.append("image", file);
  const data = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, { method: "POST", body }).then((r) => r.json()).catch(() => null);
  return data?.success ? Response.json({ url: data.data.url }) : Response.json({ message: "Upload failed" }, { status: 502 });
}
