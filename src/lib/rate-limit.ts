import 'server-only'

/**
 * Small in-memory rate limiter (per server instance). Enough for a single-server site;
 * swap for a shared store if the site ever runs on several instances.
 * Only a hash-free IP key is held, in memory, for the window length – nothing is persisted.
 */
const hits = new Map<string, number[]>()

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now()
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    hits.set(key, recent)
    return false
  }
  recent.push(now)
  hits.set(key, recent)

  // Housekeeping so the map cannot grow without bound
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k)
  }
  return true
}
