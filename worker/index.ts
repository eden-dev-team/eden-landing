interface WaitlistEntry {
  email: string
  createdAt: string
}

// In-memory store for the beta. Swap for a KV / D1 binding when you wire up
// real persistence — the front end already talks to this route over fetch().
const waitlist: WaitlistEntry[] = []

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const json = (body: unknown, status = 200, extra?: HeadersInit) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...extra },
  })

export default {
  async fetch(request) {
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

      if (waitlist.some((entry) => entry.email === email)) {
        return json({ ok: true, message: "You're already on the list!" })
      }

      waitlist.push({ email, createdAt: new Date().toISOString() })

      return json({
        ok: true,
        message: "You're on the list — we'll be in touch soon.",
        position: waitlist.length,
      })
    }

    // Any other /api/* path is a 404; non-/api paths fall through to assets.
    if (url.pathname.startsWith('/api/')) {
      return json({ error: 'Not found' }, 404)
    }

    return new Response(null, { status: 404 })
  },
} satisfies ExportedHandler<Env>
