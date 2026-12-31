import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { canSetupOwner, passwordHash } from "@/lib/auth";
import { consumeRateLimit } from "@/lib/rate-limit";

const setupSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(12).max(128),
  setupToken: z.string().min(16),
});

export async function POST(request: NextRequest) {
  if (!consumeRateLimit(`admin-setup:${request.headers.get("x-forwarded-for") ?? "local"}`, 3, 60 * 60_000)) {
    return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  }
  const parsed = setupSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid setup details." }, { status: 400 });
  if (!(await canSetupOwner())) return NextResponse.json({ error: "Owner setup is closed." }, { status: 409 });
  const expected = process.env.ADMIN_SETUP_TOKEN;
  if (!expected || parsed.data.setupToken !== expected) {
    return NextResponse.json({ error: "Invalid setup token." }, { status: 403 });
  }
  if (process.env.ADMIN_EMAIL && parsed.data.email.toLowerCase() !== process.env.ADMIN_EMAIL.toLowerCase()) {
    return NextResponse.json({ error: "Email is not authorised." }, { status: 403 });
  }
  const user = await prisma.adminUser.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      passwordHash: passwordHash(parsed.data.password),
      role: "OWNER",
    },
  });
  return NextResponse.json({ id: user.id });
}
