import { useState } from 'react'
import { education, experience, exploring, hobbies, profile, projects, skills } from '../content/profile.js'
import Pixel from './Pixel.jsx'

// Brand logos come from the Simple Icons CDN (no dependency). Map a label to
// its slug; anything not listed just shows the little accent dot instead.
const SLUGS = {
  c: 'c', 'c++': 'cplusplus', python: 'python', javascript: 'javascript', typescript: 'typescript',
  react: 'react', sveltekit: 'svelte', tailwind: 'tailwindcss', vite: 'vite', html: 'html5', css: 'css',
  'node.js': 'nodedotjs', express: 'express', fastapi: 'fastapi',
  mongodb: 'mongodb', mysql: 'mysql', supabase: 'supabase', firebase: 'firebase', prisma: 'prisma', postgresql: 'postgresql',
  git: 'git', linux: 'linux', postman: 'postman', ollama: 'ollama',
  github: 'github', leetcode: 'leetcode', codeforces: 'codeforces',
  instagram: 'instagram', facebook: 'facebook',
  cmake: 'cmake', vercel: 'vercel', render: 'render', 'github copilot': 'githubcopilot',
}
// Logos that are near-black get forced to a light colour so they read on black.
const DARK = new Set(['express', 'prisma', 'ollama', 'github'])
function iconUrl(name) {
  const slug = SLUGS[name.toLowerCase()]
  if (!slug) return null
  return `https://cdn.simpleicons.org/${slug}` + (DARK.has(slug) ? '/e6e6e6' : '')
}

// Brands the Simple Icons CDN no longer serves get an inline SVG instead.
// (LinkedIn was removed from Simple Icons, so it 404s there.)
const INLINE_ICONS = {
  linkedin: {
    color: '#0A66C2',
    path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  },
}
// Renders a brand logo: inline SVG when we have one, else the CDN image.
function BrandIcon({ label, size = 16 }) {
  const inline = INLINE_ICONS[label.toLowerCase()]
  if (inline) {
    return (
      <svg className="tech-ic" width={size} height={size} viewBox="0 0 24 24" fill={inline.color} aria-hidden="true">
        <path d={inline.path} />
      </svg>
    )
  }
  const url = iconUrl(label)
  if (!url) return null
  return (
    <img className="tech-ic" src={url} alt="" width={size} height={size} loading="lazy"
      onError={(e) => e.currentTarget.remove()} />
  )
}

// A tech chip, with a brand logo when we have one.
function Chip({ label }) {
  const url = iconUrl(label)
  return (
    <span className={`tag ${url ? 'tag--icon' : ''}`}>
      {url && (
        <img className="tech-ic" src={url} alt="" width="15" height="15" loading="lazy"
          onError={(e) => e.currentTarget.remove()} />
      )}
      {label}
    </span>
  )
}

// A single social/coding link with its brand logo.
function ProfileLink({ label, url }) {
  return (
    <a className="sociallink" href={url} target="_blank" rel="noreferrer">
      <BrandIcon label={label} size={16} />
      {label}
    </a>
  )
}

// A labelled, vertically stacked list of profile links.
function LinkGroup({ title, items }) {
  return (
    <div className="linkgroup">
      <p className="linkgroup__label">{title}</p>
      <ul className="linklist">
        {items.map((l) => (
          <li key={l.label}><ProfileLink label={l.label} url={l.url} /></li>
        ))}
      </ul>
    </div>
  )
}

// --- Small shared pieces -----------------------------------------------------

// A section heading plus a short description, the "clean editorial" header.
function Head({ id, title, blurb }) {
  return (
    <div className="head">
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      {blurb && <p className="section-blurb">{blurb}</p>}
    </div>
  )
}

// Line icons for the skill group tiles.
const GROUP_ICONS = {
  code: <path d="M8 9l-3 3 3 3M16 9l3 3-3 3" />,
  window: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M4 9.5h16" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="5" width="16" height="6" rx="1.5" />
      <rect x="4" y="13" width="16" height="6" rx="1.5" />
      <path d="M7.5 8h.01M7.5 16h.01" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
  tool: <path d="M15 7a3.5 3.5 0 0 0-4.6 4.6L4 18l2 2 6.4-6.4A3.5 3.5 0 0 0 17 9l-2.3 2.3-1.7-1.7L15.3 7z" />,
  ai: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
    </>
  ),
  concept: (
    <>
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.4.3.5.7.5 1.1v1h6v-1c0-.4.1-.8.5-1.1A6 6 0 0 0 12 3z" />
      <path d="M9 19h6M10 22h4" />
    </>
  ),
}
function GroupIcon({ name }) {
  return (
    <svg className="tile__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GROUP_ICONS[name]}
    </svg>
  )
}

// Pixel sprites for the hobby cards.
const INVADER = [
  '..X.....X..',
  '...X...X...',
  '..XXXXXXX..',
  '.XX.XXX.XX.',
  'XXXXXXXXXXX',
  'X.XXXXXXX.X',
  'X.X.....X.X',
  '...XX.XX...',
]
const FILM = [
  'XXXXXXXXXXXX',
  'XoXoXoXoXoXX',
  'XFFFFFFFFFFX',
  'XFFFFFFFFFFX',
  'XFFFFFFFFFFX',
  'XoXoXoXoXoXX',
  'XXXXXXXXXXXX',
]

// --- Sections ----------------------------------------------------------------

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <Head id="about" title="About" blurb="A quick introduction." />
      <div className="panel panel--wide">
        {profile.bio.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <Head id="projects" title="Projects" blurb="A few things I have designed and built." />
      <div className="grid">
        {projects.map((p) => (
          <article key={p.title} className="panel">
            <h3 className="card__title">{p.title}</h3>
            <p>{p.description}</p>
            <div className="chips">
              {p.tags.map((t) => (
                <Chip key={t} label={t} />
              ))}
            </div>
            <div className="card__links">
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer">Repository</a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer">Live demo</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <Head id="skills" title="Skills" blurb="The languages, frameworks and tools I work with." />
      <div className="grid">
        {skills.map((s) => (
          <div key={s.group} className="panel">
            <div className="skill-head">
              <span className="tile"><GroupIcon name={s.icon} /></span>
              <h3 className="card__title">{s.group}</h3>
              <span className="skill-count">{String(s.items.length).padStart(2, '0')}</span>
            </div>
            <div className="chips">
              {s.items.map((item) => (
                <Chip key={item} label={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Exploring() {
  return (
    <section id="exploring" className="section" aria-labelledby="exploring-title">
      <Head id="exploring" title="Exploring" blurb="What I'm digging into right now." />
      <div className="grid">
        {exploring.map((e) => (
          <div key={e.title} className="panel">
            <h3 className="card__title">{e.title}</h3>
            <p>{e.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <Head id="experience" title="Experience" blurb="Where I have been building and leading." />
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.period + e.title} className="timeline__item">
            <p className="timeline__period">{e.period}</p>
            <h3 className="card__title">
              {e.title} <span className="muted">· {e.place}</span>
            </h3>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <Head id="education" title="Education" blurb="Where I am studying." />
      <ol className="timeline">
        {education.map((e) => (
          <li key={e.period + e.title} className="timeline__item">
            <p className="timeline__period">{e.period}</p>
            <h3 className="card__title">
              {e.title} <span className="muted">· {e.place}</span>
            </h3>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Hobbies() {
  return (
    <section id="hobbies" className="section" aria-labelledby="hobbies-title">
      <Head id="hobbies" title="Hobbies" blurb="What I get up to away from the keyboard." />
      <div className="grid">
        {hobbies.map((h) => (
          <div key={h.title} className="panel hobby">
            <span className="hobby__icon">
              {h.kind === 'gaming' ? (
                <Pixel rows={INVADER} colors={{ X: '#7ee08a' }} className="hobby__pixel" title="Pixel space invader" />
              ) : (
                <Pixel rows={FILM} colors={{ X: '#6b7078', o: '#050506', F: '#c8a24b' }} className="hobby__pixel" title="Pixel film strip" />
              )}
            </span>
            <div>
              <h3 className="card__title">{h.title}</h3>
              <p>{h.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [msg, setMsg] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = (data.get('name') || '').toString().trim()
    const email = (data.get('email') || '').toString().trim()
    const message = (data.get('message') || '').toString().trim()

    if (!name || !email || !message) {
      setStatus('error'); setMsg('Please fill in your name, email and a message.'); return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error'); setMsg('That email address does not look right.'); return
    }

    setStatus('sending'); setMsg('')
    try {
      // FormSubmit relays the message to the owner's email — no API key needed.
      // Uses the form ID (not the naked email) so the address stays private.
      const res = await fetch(`https://formsubmit.co/ajax/${profile.formsubmitId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: 'New message from your portfolio',
          _template: 'table',
          _honey: (data.get('_honey') || '').toString(),
        }),
      })
      const json = await res.json()
      if (json.success === true || json.success === 'true') {
        setStatus('success'); setMsg('Message sent — thanks, I will get back to you.'); form.reset()
      } else {
        setStatus('error'); setMsg(json.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error'); setMsg('Network error — please try again.')
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <Head id="contact" title="Contact" blurb="Have something to build or talk about? Drop a line." />
      <div className="contact">
        <form className="form panel" onSubmit={onSubmit} noValidate>
          {/* honeypot — real people leave this empty */}
          <input type="text" name="_honey" className="sr-only" tabIndex={-1} autoComplete="off" />

          <div className="field">
            <label htmlFor="cf-name">Name</label>
            <input id="cf-name" name="name" type="text" autoComplete="name" placeholder="Your name" />
          </div>
          <div className="field">
            <label htmlFor="cf-email">Email</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
          </div>
          <div className="field">
            <label htmlFor="cf-message">Message</label>
            <textarea id="cf-message" name="message" rows={5} placeholder="What's on your mind?"></textarea>
          </div>

          <button className="button" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className={`form__status form__status--${status}`} role="status" aria-live="polite">{msg}</p>
        </form>

        <aside className="contact__aside panel">
          <p className="muted">Prefer email?</p>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          {profile.resumeUrl && (
            <a className="button contact__resume" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Résumé
            </a>
          )}
          <LinkGroup title="Socials" items={profile.socials} />
          <LinkGroup title="Coding profiles" items={profile.coding} />
        </aside>
      </div>
    </section>
  )
}
