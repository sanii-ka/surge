import "server-only";
import { createHash, pbkdf2Sync, randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

const COOKIE = "__Host-pw_admin";

function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  const key = pbkdf2Sync(password, salt, 310_000, 32, "sha256").toString("hex");
  return `${salt}:${key}`;
}

function verifyPassword(password: string, stored: string) {
  const [salt, expectedHex] = stored.split(":");
  if (!salt || !expectedHex) return false;
  const actual = Buffer.from(pbkdf2Sync(password, salt, 310_000, 32, "sha256").toString("hex"), "hex");
  const expected = Buffer.from(expectedHex, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function passwordHash(password: string) {
  return hashPassword(password);
}

export async function canSetupOwner() {
  return (await prisma.adminUser.count()) === 0;
}

export async function authenticate(email: string, password: string) {
  const user = await prisma.adminUser.findUnique({ where: { email: email.toLowerCase() } });
  if (!user?.active || !verifyPassword(password, user.passwordHash)) return null;
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  await prisma.adminSession.create({
    data: { userId: user.id, tokenHash, expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000) },
  });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
  return user;
}

export async function currentAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const session = await prisma.adminSession.findUnique({
    where: { tokenHash },
    include: { user: true },
  });
  if (!session || session.revokedAt || session.expiresAt <= new Date() || !session.user.active) return null;
  return session.user;
}

export async function logoutAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (token) {
    const tokenHash = createHash("sha256").update(token).digest("hex");
    await prisma.adminSession.updateMany({ where: { tokenHash }, data: { revokedAt: new Date() } });
  }
  (await cookies()).delete(COOKIE);
}
