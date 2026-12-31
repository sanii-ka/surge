const requiredServer = [
  "DATABASE_URL",
] as const;

export function serverEnv() {
  const missing = requiredServer.filter((key) => !process.env[key]);
  if (missing.length && process.env.NODE_ENV === "production") {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }

  return {
    databaseUrl: process.env.DATABASE_URL ?? "",
    appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    adminEmail: process.env.ADMIN_EMAIL ?? "",
    sessionSecret: process.env.ADMIN_SESSION_SECRET ?? "",
  };
}
