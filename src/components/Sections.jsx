import { useState } from 'react'
import { education, experience, exploring, hobbies, profile, projects, skills } from '../content/profile.js'
import Icon from './Icons.jsx'
import Pixel from './Pixel.jsx'

// --- Small shared pieces -----------------------------------------------------

// A skill or technology, with its icon.
function Chip({ label }) {
  return <span className="tag"><Icon label={label} />{label}</span>
}

// A single social/coding link with its brand logo.
function ProfileLink({ label, url }) {
  return (
    <a className="sociallink" href={url} target="_blank" rel="noreferrer">
      <Icon label={label} />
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

// A section heading plus a short description, the "clean editorial" header.
function Head({ id, title, blurb }) {
  return (
    <div className="head">
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      {blurb && <p className="section-blurb">{blurb}</p>}
    </div>
  )
}

// A dated list, used by Experience and Education.
function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((e) => (
        <li key={e.title} className="timeline__item">
          <p className="timeline__period">{e.period}</p>
          <h3 className="card__title">
            {e.title} <span className="muted">· {e.place}</span>
          </h3>
          <p>{e.text}</p>
        </li>
      ))}
    </ol>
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
const MOUNTAINS = [
  '..........SS',
  '....W.....SS',
  '...WWW......',
  '..WMWMM.W...',
  '..MMMMMWWW..',
  '.MMMMMMMMMM.',
  'MMMMMMMMMMMM',
  'GGGGGGGGGGGG',
]
const HOBBY_ICONS = {
  gaming: { rows: INVADER, colors: { X: '#7ee08a' }, title: 'Pixel space invader' },
  cinema: { rows: FILM, colors: { X: '#6b7078', o: '#050506', F: '#c8a24b' }, title: 'Pixel film strip' },
  travel: { rows: MOUNTAINS, colors: { S: '#f2c14e', W: '#ededf0', M: '#6f8fb0', G: '#7ee08a' }, title: 'Pixel mountains' },
}

// --- Sections ----------------------------------------------------------------

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <Head id="about" title="About" blurb="A quick introduction." />
      <div className="panel">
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
            {(p.repo || p.demo) && (
              <div className="card__links">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer">Repository</a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">Live demo</a>
                )}
              </div>
            )}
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
        {skills.map((s, i) => (
          <div key={s.group} className="panel">
            <div className="skill-head">
              <span className="tile"><Icon label={`group:${s.icon}`} size={21} /></span>
              <h3 className="card__title">{s.group}</h3>
              <span className="skill-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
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
      <Timeline items={experience} />
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <Head id="education" title="Education" blurb="Where I am studying." />
      <Timeline items={education} />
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
              <Pixel {...HOBBY_ICONS[h.kind]} className="hobby__pixel" />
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
