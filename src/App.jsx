import { useState } from 'react'

function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-purple-700 to-purple-950 ring-1 ring-gold-400/40">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M12 3l1.8 5.4L19 10.2l-4.2 3.6 1.4 5.4L12 16.5 7.8 19.2l1.4-5.4L5 10.2l5.2-1.8L12 3z"
            fill="url(#g1)"
            stroke="url(#g1)"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="g1" x1="0" x2="24" y1="0" y2="24">
              <stop offset="0%" stopColor="#f7d774" />
              <stop offset="100%" stopColor="#e9b13b" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/10" />
      </div>
      <div className="leading-tight">
        <div className="font-display text-lg tracking-wide text-gradient-gold">
          SerenityAbi
        </div>
        <div className="-mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-purple-300/70">
          LLC
        </div>
      </div>
    </div>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    { href: '#about', label: 'About' },
    { href: '#apps', label: 'Apps' },
    { href: '#mission', label: 'Mission' },
    { href: '#contact', label: 'Contact' },
  ]
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-purple-900/30 bg-slate-950/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="shrink-0">
          <Logo />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-purple-200/80 transition hover:text-gold-300"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden rounded-full border border-gold-400/40 bg-gold-400/10 px-5 py-2 text-sm font-semibold text-gold-200 transition hover:bg-gold-400/20 hover:text-gold-100 md:inline-block"
        >
          Get in touch
        </a>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-purple-200 md:hidden"
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="border-t border-purple-900/40 bg-slate-950/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-purple-200/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-full border border-gold-400/40 bg-gold-400/10 px-5 py-2 text-center text-sm font-semibold text-gold-200"
            >
              Get in touch
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-radial-purple pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="absolute inset-0 bg-grid-faint opacity-40" aria-hidden="true" />
      <div className="absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-purple-700/30 blur-3xl animate-pulse-glow" aria-hidden="true" />
      <div className="absolute right-[-120px] top-1/3 h-[320px] w-[320px] rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-900/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-purple-200 backdrop-blur">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-300" />
          </span>
          AI for the people who matter most
        </div>

        <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Thoughtful AI for{' '}
          <span className="text-gradient-gold">families</span>,{' '}
          <span className="text-gradient-gold">homeschoolers</span>,
          <br className="hidden sm:block" /> and{' '}
          <span className="text-gradient-gold">faith-based</span> communities.
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-purple-200/80 sm:text-xl">
          SerenityAbi LLC builds AI-powered apps that bring calm, learning, and
          connection into the homes and hearts of the people who shape the next
          generation.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#apps"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-7 py-3.5 text-sm font-semibold text-purple-950 shadow-lg shadow-gold-500/20 transition hover:shadow-gold-500/40"
          >
            Explore our apps
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-900/30 px-7 py-3.5 text-sm font-semibold text-purple-100 backdrop-blur transition hover:border-purple-300/60 hover:bg-purple-800/40"
          >
            Learn our story
          </a>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-purple-300/60">
          <div className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-gold-400" />
            Privacy-first
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-gold-400" />
            Family-friendly by design
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-gold-400" />
            Faith & values respected
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const stats = [
    { value: '3', label: 'App categories in development' },
    { value: '100%', label: 'Family-first design philosophy' },
    { value: '∞', label: 'Possibilities for the next generation' },
  ]
  return (
    <section id="about" className="relative border-y border-purple-900/30 bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            About SerenityAbi
          </div>
          <h2 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Technology that{' '}
            <span className="text-gradient-purple-gold">honors the home</span>.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-purple-200/80">
            We believe artificial intelligence should serve people — not the
            other way around. SerenityAbi LLC was founded to create digital
            tools that strengthen families, deepen faith, and make learning
            joyful.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-purple-200/80">
            Every app we build is grounded in three commitments: gentle design,
            real-world usefulness, and respect for the values that hold homes
            together.
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -m-4 rounded-3xl bg-gradient-to-br from-purple-700/30 via-transparent to-gold-400/10 blur-2xl" aria-hidden="true" />
          <div className="relative grid gap-4 rounded-2xl border border-purple-700/30 bg-gradient-to-br from-purple-950/60 to-slate-950/80 p-8 backdrop-blur ring-glow-purple">
            <div className="grid grid-cols-3 gap-6 border-b border-purple-800/40 pb-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-bold text-gradient-gold sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-purple-300/70">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-3 pt-2 text-sm text-purple-200/80">
              {[
                'Apps that calm, not distract',
                'Content that teaches and uplifts',
                'AI guided by your values, not ours',
              ].map((line) => (
                <div key={line} className="flex items-start gap-3">
                  <svg viewBox="0 0 24 24" fill="none" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400">
                    <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CategoryCard({ icon, title, eyebrow, description, examples, accent }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-purple-800/40 bg-gradient-to-b from-purple-950/40 to-slate-950/60 p-8 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-gold-400/40">
      <div
        className={`absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-30 blur-3xl transition duration-500 group-hover:opacity-60 ${accent}`}
        aria-hidden="true"
      />
      <div className="relative">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-800 to-purple-950 text-gold-300 ring-1 ring-gold-400/30 transition group-hover:ring-gold-400/60">
          {icon}
        </div>
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400/80">
          {eyebrow}
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold text-white">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-purple-200/75">
          {description}
        </p>
        <ul className="mt-6 space-y-2">
          {examples.map((ex) => (
            <li key={ex} className="flex items-center gap-2 text-sm text-purple-200/70">
              <span className="h-1 w-1 rounded-full bg-gold-400" />
              {ex}
            </li>
          ))}
        </ul>
        <div className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300/90 transition group-hover:text-gold-200">
          Coming soon
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 transition group-hover:translate-x-0.5">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}

function LiveAppCard({ name, description, url, buttonText, category, icon }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-2xl border border-emerald-700/30 bg-gradient-to-b from-emerald-950/30 via-purple-950/40 to-slate-950/70 p-8 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50"
    >
      <div
        className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-emerald-500 opacity-25 blur-3xl transition duration-500 group-hover:opacity-50"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl transition duration-500 group-hover:opacity-70"
        aria-hidden="true"
      />
      <div className="relative">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-950 text-emerald-200 ring-1 ring-emerald-400/40 transition group-hover:ring-emerald-300/70">
            {icon}
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-900/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
            </span>
            Live now
          </div>
        </div>
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/80">
          {category}
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold text-white">
          {name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-purple-200/80">
          {description}
        </p>
        <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/20 transition group-hover:shadow-emerald-400/40">
          {buttonText}
        </div>
      </div>
    </a>
  )
}

function LiveApps() {
  const liveApps = [
    {
      name: "Nature's Remedies",
      description:
        'Discover herbal remedies and wellness rituals for your health concerns. Powered by AI.',
      url: 'https://herbal-remedy-finder.onrender.com',
      buttonText: 'Explore Now →',
      category: 'Family & Wellness',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
          <path
            d="M12 21c0-5 3-8 8-9-1 5-4 8-8 9z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 21c0-5-3-8-8-9 1 5 4 8 8 9z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 21V9"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 9c0-3 2-5 5-5 0 3-2 5-5 5z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ]

  return (
    <div className="mt-24 sm:mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
          <span className="h-px w-8 bg-emerald-400/50" />
          Live now
          <span className="h-px w-8 bg-emerald-400/50" />
        </div>
        <h3 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
          Available <span className="text-gradient-gold">today</span>.
        </h3>
        <p className="mt-4 text-base text-purple-200/75">
          Our first apps are already in the wild. Try them, share them, and tell
          us what you'd love to see next.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:gap-8 md:grid-cols-2">
        {liveApps.map((app) => (
          <LiveAppCard key={app.name} {...app} />
        ))}
      </div>
    </div>
  )
}

function Apps() {
  const categories = [
    {
      eyebrow: 'For curious learners',
      title: 'Homeschool Apps',
      description:
        'AI-guided lessons, adaptive practice, and creative companions that meet each child where they are — without ever pulling them away from the people teaching them.',
      examples: ['Adaptive lesson planners', 'Reading & writing companions', 'Curriculum-friendly AI tutors'],
      accent: 'bg-purple-500',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
          <path d="M3 7l9-4 9 4-9 4-9-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7 10v5c0 1 2 3 5 3s5-2 5-3v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M21 7v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      eyebrow: 'For the soul',
      title: 'Faith Apps',
      description:
        'Prayer companions, scripture study, and devotional tools designed to deepen faith — built with reverence for tradition and the quiet rhythms of daily worship.',
      examples: ['Daily devotional guides', 'Scripture study companions', 'Prayer & reflection journals'],
      accent: 'bg-gold-500',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
          <path d="M12 3v18M5 8h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 13a4 4 0 008 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      eyebrow: 'For everyday calm',
      title: 'Family & Wellness Apps',
      description:
        'Gentle tools for the rhythms of family life — routines, mindful moments, and conversations that bring people closer together at home.',
      examples: ['Family routines & chore harmony', 'Mindfulness for kids and parents', 'Connection-first conversation prompts'],
      accent: 'bg-purple-400',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
          <path
            d="M12 21s-7-4.35-7-10a4 4 0 017-2.65A4 4 0 0119 11c0 5.65-7 10-7 10z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ]

  return (
    <section id="apps" className="relative bg-radial-purple py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid-faint opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            What we're building
          </div>
          <h2 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Three families of apps, <br className="hidden sm:block" />
            <span className="text-gradient-gold">one shared purpose</span>.
          </h2>
          <p className="mt-6 text-lg text-purple-200/80">
            Each SerenityAbi app is crafted for a specific corner of family life
            — but all of them are built to be calm, considered, and worthy of a
            place in your home.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <CategoryCard key={c.title} {...c} />
          ))}
        </div>

        <LiveApps />
      </div>
    </section>
  )
}

function Mission() {
  const pillars = [
    {
      title: 'Calm by design',
      body: 'No dark patterns. No infinite feeds. Our apps are made to be set down, not stared at.',
    },
    {
      title: 'Values-aligned AI',
      body: 'AI that respects faith, family, and the quiet authority of parents — not algorithms.',
    },
    {
      title: 'Built to last',
      body: 'Tools that grow with your family across seasons, ages, and chapters of life.',
    },
  ]
  return (
    <section id="mission" className="relative border-y border-purple-900/30 bg-slate-950 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.title} className="relative pl-6">
              <div className="absolute left-0 top-1.5 h-full w-px bg-gradient-to-b from-gold-400/60 via-purple-500/30 to-transparent" />
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
                0{i + 1}
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                {p.title}
              </h3>
              <p className="mt-3 text-purple-200/75 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-radial-purple" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-700/20 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
          Coming soon
        </div>
        <h2 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Be among the first to{' '}
          <span className="text-gradient-gold">walk this road</span> with us.
        </h2>
        <p className="mt-6 text-lg text-purple-200/80">
          Our first apps are launching soon. Leave your email and we'll quietly
          let you know when they're ready — no spam, no noise, just a small
          note from our family to yours.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@yourfamily.com"
            disabled={submitted}
            className="w-full flex-1 rounded-full border border-purple-700/50 bg-purple-950/50 px-6 py-3.5 text-purple-100 placeholder:text-purple-300/40 backdrop-blur transition focus:border-gold-400/60 focus:outline-none focus:ring-2 focus:ring-gold-400/30 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={submitted}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-7 py-3.5 text-sm font-semibold text-purple-950 shadow-lg shadow-gold-500/20 transition hover:shadow-gold-500/40 disabled:opacity-70"
          >
            {submitted ? 'Thank you ✦' : 'Notify me'}
          </button>
        </form>

        {submitted && (
          <p className="mt-4 text-sm text-gold-300/80">
            We've added you to the list. We'll be in touch soon.
          </p>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-purple-300/60">
          <a href="mailto:hello@serenityabi.com" className="transition hover:text-gold-300">
            hello@serenityabi.com
          </a>
          <span className="h-1 w-1 rounded-full bg-purple-700" />
          <span>Made with care in the United States</span>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-purple-900/40 bg-slate-950 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-purple-300/60 sm:flex-row">
        <Logo />
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href="#about" className="transition hover:text-gold-300">About</a>
          <a href="#apps" className="transition hover:text-gold-300">Apps</a>
          <a href="#contact" className="transition hover:text-gold-300">Contact</a>
        </div>
        <div>© {new Date().getFullYear()} SerenityAbi LLC</div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-purple-100">
      <Nav />
      <main>
        <Hero />
        <About />
        <Apps />
        <Mission />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
