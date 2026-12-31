const windows = new Map<string, { count: number; resetAt: number }>();

export function consumeRateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const entry = windows.get(key);
  if (!entry || entry.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}
