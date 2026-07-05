interface WaitlistEntry {
  email: string
  createdAt: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Keys used inside the WAITLIST KV namespace.
//   entry:<email>  -> JSON-encoded WaitlistEntry (presence == already on list)
//   counter        -> stringified number of confirmed entries, for position
const ENTRY_PREFIX = 'entry:'
const COUNTER_KEY = 'counter'

const json = (body: unknown, status = 200, extra?: HeadersInit) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...extra },
  })

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/api/waitlist') {
      if (request.method !== 'POST') {
        return json({ error: 'Method not allowed' }, 405, {
          Allow: 'POST',
        })
      }

      let body: unknown
      try {
        body = await request.json()
      } catch {
        return json({ error: 'Invalid JSON body' }, 400)
      }

      const email =
        typeof body === 'object' && body !== null && 'email' in body
          ? String((body as { email: unknown }).email).trim().toLowerCase()
          : ''

      if (!EMAIL_RE.test(email)) {
        return json({ error: 'A valid email address is required.' }, 400)
      }

      const entryKey = ENTRY_PREFIX + email

      // Already on the list? KV get() returns null for a miss.
      const existing = await env.WAITLIST.get(entryKey)
      if (existing !== null) {
        return json({ ok: true, message: "You're already on the list!" })
      }

      const createdAt = new Date().toISOString()

      // Append the entry and bump the position counter. Each put resolves
      // independently — order doesn't matter — but we await the counter first
      // so we can report an accurate position in the response.
      const currentCountStr = await env.WAITLIST.get(COUNTER_KEY)
      const currentCount = currentCountStr ? Number(currentCountStr) : 0
      const position = currentCount + 1

      await Promise.all([
        env.WAITLIST.put(entryKey, JSON.stringify({ email, createdAt } satisfies WaitlistEntry)),
        env.WAITLIST.put(COUNTER_KEY, String(position)),
      ])

      return json({
        ok: true,
        message: "You're on the list — we'll be in touch soon.",
        position,
      })
    }

    // Any other /api/* path is a 404; non-/api paths fall through to assets.
    if (url.pathname.startsWith('/api/')) {
      return json({ error: 'Not found' }, 404)
    }

    return new Response(null, { status: 404 })
  },
} satisfies ExportedHandler<Env>
