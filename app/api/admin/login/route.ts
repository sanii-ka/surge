import { NextRequest, NextResponse } from "next/server";
import { authenticate } from "@/lib/auth";
import { consumeRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  if (!consumeRateLimit(`admin-login:${request.headers.get("x-forwarded-for") ?? "local"}`, 10, 15 * 60_000)) {
    return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  }
  if (request.headers.get("origin") && !request.headers.get("origin")?.endsWith(new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").host)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  const contentType = request.headers.get("content-type") ?? "";
  const body = contentType.includes("application/json")
    ? await request.json()
    : Object.fromEntries(await request.formData());
  const email = typeof body.email === "string" ? body.email : "";
  const password = typeof body.password === "string" ? body.password : "";
  const user = await authenticate(email, password);
  if (!user) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  return NextResponse.redirect(new URL("/admin", request.url), 303);
}
