import { useState, type FormEvent } from 'react'
import './App.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'loading' | 'ok' | 'err'

const features = [
  {
    title: 'Autonomous agents',
    desc: 'Spawn agents that plan, act, and verify — handling multi-step work without constant supervision.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Built-in memory',
    desc: 'Every session is persisted and recalled, so your agents remember context across runs and projects.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    title: 'Tool-native runtime',
    desc: 'Read files, run shell, and ship code from a sandboxed workspace. Connect your tools with first-class bindings.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: 'Edge-fast by default',
    desc: 'Runs on Cloudflare Workers — responses in milliseconds, deployed to hundreds of cities worldwide.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: 'Secure by design',
    desc: 'Secrets stay server-side. Your credentials never reach the model or the browser — only what an action needs.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: 'Git as the source of truth',
    desc: 'Every change is a branch and a pull request. Review, collaborate, and roll back — your work is always versioned.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9v1a3 3 0 0 1-3 3H9a3 3 0 0 0-3 3v1" />
      </svg>
    ),
  },
]

const testimonials = [
  {
    quote:
      "Eden replaced three internal tools for us. What used to take a week of scaffolding now ships in an afternoon — and the PRs are actually reviewable.",
    name: 'Maya Okonkwo',
    role: 'Staff Engineer, Northwind',
    color: '#7c5cff',
  },
  {
    quote:
      'The agent remembers our codebase conventions across sessions. It feels like pair-programming with someone who has been here for years.',
    name: 'Daniel Reyes',
    role: 'Eng Lead, Lumen Labs',
    color: '#4dd4ac',
  },
  {
    quote:
      'We went from idea to deployed prototype without touching a terminal. Eden handles the whole slice — UI, API, the lot.',
    name: 'Priya Shah',
    role: 'Founder, Driftwood',
    color: '#ff8a5b',
  },
]

function App() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!EMAIL_RE.test(email)) {
      setStatus('err')
      setMessage('Please enter a valid email address.')
      return
    }
    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }
      setStatus('ok')
      setMessage("You're on the list — we'll be in touch soon.")
      setEmail('')
    } catch (err) {
      setStatus('err')
      setMessage(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container navbar-inner">
          <a href="#" className="brand">
            <span className="brand-mark">e</span>
            Eden
          </a>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#testimonials">Customers</a>
            <a href="#waitlist">Pricing</a>
          </div>
          <div className="nav-cta">
            <a href="#waitlist" className="btn btn-primary">
              Join the waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="container hero-content">
          <span className="eyebrow">
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent-2)' }} />
            Now in private beta
          </span>
          <h1>
            The agent that <span className="gradient-text">builds, ships,</span> and remembers.
          </h1>
          <p className="lead">
            Eden is an autonomous engineering agent that turns a single prompt
            into a full-stack application — scaffolds the project, writes the
            code, opens a pull request, and remembers everything for next time.
          </p>
          <div className="hero-actions">
            <a href="#waitlist" className="btn btn-primary">
              Get early access
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#how" className="btn btn-ghost">See how it works</a>
          </div>
          <div className="hero-meta">
            <span>No credit card required</span>
            <span className="dot" />
            <span>Open-source friendly</span>
            <span className="dot" />
            <span>Runs on the edge</span>
          </div>
        </div>
      </header>

      {/* Logos */}
      <section className="logos">
        <div className="container">
          <p className="logos-label">Trusted by teams building at every stage</p>
          <div className="logos-row">
            <span>Northwind</span>
            <span>Lumen</span>
            <span>Driftwood</span>
            <span>Aperture</span>
            <span>Halcyon</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" id="features">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Capabilities</span>
            <h2>Everything an engineer needs — automated.</h2>
            <p>
              Eden isn't a code generator. It's a complete engineering loop:
              plan, build, verify, and ship, all backed by persistent memory and
              the tools you already use.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works / bento */}
      <section className="section" id="how" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>From prompt to pull request.</h2>
            <p>Three steps, no terminal required. Eden handles the rest.</p>
          </div>
          <div className="bento">
            <div className="bento-card">
              <h3>1. Describe what you want</h3>
              <p>
                Write a sentence or a spec. Eden breaks the request into tasks,
                picks the right stack, and plans the work before writing a line
                of code.
              </p>
            </div>
            <div className="bento-card">
              <h3>2. It builds the whole slice</h3>
              <p>
                Front end, API, data model, tests. Eden writes, verifies with a
                real build, and fixes what breaks — iteratively, like a human
                would.
              </p>
            </div>
            <div className="bento-card wide">
              <h3>3. It opens a pull request</h3>
              <p>
                Nothing is "done" until it lives in GitHub. Eden commits to a
                branch and opens a reviewable PR — you stay in control of what
                ships.
              </p>
              <div className="bento-mock">
                <div><span className="c">$</span> eden build "landing page for eden"</div>
                <div><span className="k">→</span> <span className="v">created repo eden-dev-team/eden-landing</span></div>
                <div><span className="k">→</span> <span className="v">scaffolded react + worker project</span></div>
                <div><span className="k">→</span> <span className="v">built landing page + waitlist api</span></div>
                <div><span className="k">→</span> <span className="v">build passed ✓</span></div>
                <div><span className="k">→</span> <span className="v">opened PR #1  ready for review</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" id="testimonials" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Loved by builders</span>
            <h2>Teams ship faster with Eden.</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t) => (
              <div className="testimonial-card" key={t.name}>
                <p>"{t.quote}"</p>
                <div className="testimonial-author">
                  <span className="avatar" style={{ background: t.color }}>
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div>
                    <div className="name">{t.name}</div>
                    <div className="role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Waitlist */}
      <section className="cta" id="waitlist">
        <div className="container">
          <div className="cta-card">
            <span className="eyebrow">Join the beta</span>
            <h2 style={{ marginTop: 20 }}>Be first in line for Eden.</h2>
            <p>
              We're rolling out access in waves. Drop your email and we'll let
              you in as soon as your spot opens.
            </p>
            <form className="waitlist-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                disabled={status === 'loading'}
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Joining…' : 'Join waitlist'}
              </button>
            </form>
            {message && (
              <p className={`form-msg ${status === 'ok' ? 'ok' : 'err'}`}>
                {message}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="brand">
                <span className="brand-mark">e</span>
                Eden
              </a>
              <p>
                The autonomous engineering agent that builds, ships, and
                remembers. From prompt to pull request.
              </p>
            </div>
            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#how">How it works</a></li>
                <li><a href="#waitlist">Pricing</a></li>
                <li><a href="#waitlist">Changelog</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Resources</h4>
              <ul>
                <li><a href="#">Documentation</a></li>
                <li><a href="#">Guides</a></li>
                <li><a href="#">API reference</a></li>
                <li><a href="#">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Eden. All rights reserved.</span>
            <div className="footer-social">
              <a href="#" aria-label="GitHub">GitHub</a>
              <a href="#" aria-label="X">X</a>
              <a href="#" aria-label="Discord">Discord</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
