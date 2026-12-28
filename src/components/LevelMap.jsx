import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Pixel from './Pixel.jsx'

// LevelMap — an "Angry Birds / level-map" background. A winding zig-zag trail
// runs down the WHOLE page with a "level node" (ring + flag) near each section,
// and an ORIGINAL pixel explorer travels along the trail as you scroll, so you
// visually progress through the levels (the sections).
//
// Why absolute, not fixed: the layer is sized to the full document height and
// positioned `absolute` at the top of the page, so the trail + nodes scroll
// with the content for free (no per-frame transform of a huge SVG) and line up
// with real sections exactly. It still sits at z-index 0 — behind `.page`
// (z-index 1) like `.stars` — is aria-hidden, and never eats pointer events, so
// section text and cards stay fully legible on black. Only the little traveling
// character is moved per frame (one GPU transform), throttled with rAF.

// Sections in scroll order (ids live in App.jsx). `top` is the hero header.
const IDS = ['top', 'about', 'projects', 'experience', 'skills', 'exploring', 'education', 'hobbies', 'contact']
// Section whose node gets a tiny "reaction" when the explorer arrives (the
// Hobbies level has its own side characters — the invader + filmstrip).
const REACT_ID = 'hobbies'

// --- Original pixel explorer (NOT a trademarked character): a round lime
// climber with a charcoal outline, two eyes and a belly band. Reuses Pixel.jsx
// so the aesthetic matches the web-slinger and hobby sprites. ---
// chars: E outline, B lime body, O white eye, P pupil, A belly band.
const SPRITE_COLORS = {
  E: '#2b2e35', // charcoal outline (matches the web-slinger body)
  B: '#b7f06a', // lime body (matches --gold)
  O: '#ededf0', // eye white
  P: '#0f1013', // pupil
  A: '#7ee08a', // belly accent (matches --green)
}
const EXPLORER = [
  '...EEEEE...',
  '..EBBBBBE..',
  '.EBBBBBBBE.',
  'EBBOOBOOBBE',
  'EBBOPBOPBBE',
  'EBBBBBBBBBE',
  'EBBBAAABBBE',
  '.EBBBBBBBE.',
  '..EBBBBBE..',
  '...EE.EE...',
]

// Build a smooth winding path through the given points (vertical S-curves).
function buildPath(points) {
  if (!points.length) return ''
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    const p0 = points[i - 1]
    const p1 = points[i]
    const my = (p0.y + p1.y) / 2 // control points at the vertical midpoint
    d += ` C ${p0.x} ${my} ${p1.x} ${my} ${p1.x} ${p1.y}`
  }
  return d
}

export default function LevelMap() {
  const pathRef = useRef(null)
  const charRef = useRef(null) // outer: positioned along the path (inline transform)
  const hopRef = useRef(null) // inner: brief bounce (its own transform, no clash)
  const lenRef = useRef(0)
  const lastNodeRef = useRef(-1)

  // Geometry recomputed on mount / resize / content-height change.
  const [geo, setGeo] = useState({ w: 0, h: 0, d: '', nodes: [] })

  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Current scroll progress 0..1 (spec: scrollY / (scrollHeight - innerHeight)).
  const progress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (max <= 0) return 0
    return Math.min(Math.max(window.scrollY / max, 0), 1)
  }

  // Place the explorer at progress along the real path geometry.
  const place = (p) => {
    const path = pathRef.current
    const el = charRef.current
    if (!path || !el) return
    const len = lenRef.current || path.getTotalLength()
    const pt = path.getPointAtLength(p * len)
    // translate to the point, then back by half its own size to centre it.
    el.style.transform = `translate(${pt.x}px, ${pt.y}px) translate(-50%, -50%)`

    // Cheap "reaction": bounce once when we reach a node that has a side char.
    const nodes = geoRef.current.nodes
    if (nodes.length) {
      let near = -1
      let best = Infinity
      for (let i = 0; i < nodes.length; i++) {
        const dy = Math.abs(nodes[i].y - pt.y)
        if (dy < best) {
          best = dy
          near = i
        }
      }
      if (near !== lastNodeRef.current) {
        lastNodeRef.current = near
        if (!reduce && nodes[near] && nodes[near].id === REACT_ID) {
          const hop = hopRef.current
          if (hop) {
            hop.classList.remove('is-react')
            void hop.offsetWidth // restart the keyframe
            hop.classList.add('is-react')
          }
        }
      }
    }
  }

  // Keep the latest geometry available inside imperative callbacks (updated in
  // an effect, never during render).
  const geoRef = useRef(geo)

  // Measure sections and rebuild the trail. Uses document coordinates so the
  // path + nodes line up with the real section positions, and re-runs whenever
  // the layout changes (resize, font load, responsive reflow).
  useLayoutEffect(() => {
    let raf = 0

    const measure = () => {
      const w = window.innerWidth
      const page = document.querySelector('.page')
      // Content height read from `.page` (not documentElement.scrollHeight) so
      // this absolute layer can never inflate its own measurement.
      const h = Math.round(
        page ? page.getBoundingClientRect().height : document.body.scrollHeight,
      )

      const nodes = IDS.map((id, i) => {
        const el = document.getElementById(id)
        let y
        if (el) {
          const r = el.getBoundingClientRect()
          // sit the node near the section's heading, not dead centre
          y = r.top + window.scrollY + Math.min(r.height * 0.3, 140)
        } else {
          y = (i / (IDS.length - 1)) * h
        }
        // switchback: alternate left / right columns
        const x = i % 2 === 0 ? Math.round(w * 0.2) : Math.round(w * 0.8)
        return { id, x, y: Math.round(y) }
      })

      // Extend the trail to the very top and bottom so it spans the full page.
      const points = [
        { x: nodes[0].x, y: 0 },
        ...nodes,
        { x: nodes[nodes.length - 1].x, y: h },
      ]
      setGeo({ w, h, d: buildPath(points), nodes })
    }

    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('resize', schedule, { passive: true })
    // Catch content-height changes (fonts, responsive reflow) without polling.
    const ro = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null
    const page = document.querySelector('.page')
    if (ro && page) ro.observe(page)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', schedule)
      if (ro) ro.disconnect()
    }
  }, [])

  // When geometry changes, cache it for callbacks, refresh the measured path
  // length, and reposition the explorer.
  useLayoutEffect(() => {
    geoRef.current = geo
    if (pathRef.current) lenRef.current = pathRef.current.getTotalLength()
    lastNodeRef.current = -1
    place(reduce ? 0 : progress())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geo.d])

  // One passive, rAF-throttled scroll listener drives the explorer. Skipped
  // entirely under reduced motion (the trail + nodes still render, parked char).
  useEffect(() => {
    if (reduce) return
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        place(progress())
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  const flagLen = 16

  return (
    <div className="levelmap" aria-hidden="true" style={{ height: geo.h || undefined }}>
      {geo.d && (
        <svg
          className="levelmap__trail"
          width={geo.w}
          height={geo.h}
          viewBox={`0 0 ${geo.w} ${geo.h}`}
          preserveAspectRatio="xMidYMin meet"
        >
          <path ref={pathRef} className="levelmap__path" d={geo.d} />
          {geo.nodes.map((n) => {
            const dir = n.x < geo.w / 2 ? 1 : -1 // flag points toward centre
            return (
              <g className="levelmap__node" key={n.id}>
                {/* little flag pole + pennant, so each node reads as a "level" */}
                <line
                  className="levelmap__pole"
                  x1={n.x}
                  y1={n.y}
                  x2={n.x}
                  y2={n.y - 22}
                />
                <path
                  className="levelmap__flag"
                  d={`M ${n.x} ${n.y - 22} L ${n.x + dir * flagLen} ${n.y - 17} L ${n.x} ${n.y - 12} Z`}
                />
                <circle className="levelmap__ring" cx={n.x} cy={n.y} r="9" />
                <circle className="levelmap__dot" cx={n.x} cy={n.y} r="3.5" />
              </g>
            )
          })}
        </svg>
      )}

      {/* The traveling explorer. Outer div is positioned along the path; the
          inner div carries the bounce so it never fights the position transform. */}
      <div className="levelmap__hero" ref={charRef}>
        <div className="levelmap__hop" ref={hopRef}>
          <Pixel rows={EXPLORER} colors={SPRITE_COLORS} className="levelmap__sprite" />
        </div>
      </div>
    </div>
  )
}
