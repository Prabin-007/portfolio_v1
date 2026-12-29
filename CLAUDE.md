# CLAUDE.md: Portfolio

Prabin Prasad's personal portfolio: a single-page React 19 + Vite site in plain JavaScript and plain CSS, with no backend. See `README.md` for running and deploying.

## Commands

- `npm run dev`: the user often has this running already, usually on port 5173. Vite refuses to start a second server for the same project, so use the running one and don't kill it.
- `npm run build` and `npm run lint`: run both before saying something is done. There are no tests, so also check visual changes in the browser, on desktop and mobile widths.

## Working with the user

- They edit files by hand between messages, mostly `profile.js` and `components.css`. Re-read a file before changing it, and keep their edits.
- Commit only when asked. Never push or deploy without asking. The GitHub repo (`Prabin-007/portfolio_v1`) is public, so nothing private belongs in a commit.
- Every claim on the site must be true, because it gets discussed in interviews. Don't invent skills, dates, numbers or links; ask, or leave the field empty.
- Keep the phone number off the site. They had it removed.

## Where things are

- `src/content/profile.js`: all the content (bio, projects, skills, experience, education, links). Text changes belong here, not in components.
- `src/components/Sections.jsx`: every section below the hero, including the contact form.
- `src/components/Icons.jsx`: every icon.
- `src/components/Hero.jsx`: title screen and loading bar (`LOAD_MS`).
- `src/components/LevelMap.jsx`: the zig-zag trail and the green explorer that follows the scroll.
- `src/hooks/useActiveSection.js`: which section is in view. Shared by the nav and the guide.
- `src/styles/theme.css`: colours, type, shared pieces. `components.css`: everything else. `levelmap.css`: the trail.

Some names are left over from earlier designs:

| Name in code | What it is now |
|---|---|
| `WebSlinger.jsx`, `.slinger` | The boy in the black hoodie, top right, who comments on each section |
| `Villain.jsx`, `.villain` | The snow leopard, shown only at Contact |
| `--gold` | The lime green accent |

## Common changes

**Add a skill or project tag:** add it in `profile.js`, then give it an icon in `Icons.jsx`. A label with no icon renders as text only, with no error.
- Brand logo: add the slug to `SLUGS`. First check that `https://cdn.simpleicons.org/<slug>` returns 200, because some brands were removed (AWS, VS Code and LinkedIn are inlined in `BRANDS`).
- Black or very dark logo: also add the slug to `DARK`, or it is invisible on the background.
- No logo: draw a line icon in `LINES`.

**Add, remove or reorder a section:** update all six places, in page order.
1. The component in `Sections.jsx`
2. `App.jsx`
3. `SECTIONS` in `Nav.jsx`
4. `LINES` in `WebSlinger.jsx` (its key order matters)
5. `IDS` in `LevelMap.jsx`
6. The `scroll-margin-top` selector in `theme.css`

**Replace the resume:** overwrite `public/resume.pdf`, then update `profile.js` to match.

## Design rules the user has settled

- Near-black background, lime accent, rounded cards. No glow-heavy or dark-blue "AI" look.
- The explorer stays behind the content. Moving it in front was tried and rejected.
- The leopard appears only at Contact.
- The loading bar plays on every page load.
- Respect `prefers-reduced-motion`. The characters are hidden on small screens.
- Character images need transparent backgrounds. Dark ones also need a light rim, like `.slinger__img`.

## Contact form

It posts to FormSubmit using `formsubmitId` in `profile.js`. The ID is public by design, not a secret. Each new domain must be activated once through an emailed link, and until then the form shows an activation message. A test submission sends the user a real email, so ask first.

## Not done yet

- Not deployed. `netlify.toml` is ready, and Vercel needs no config.
- After deploying: add `demo` to the "This Portfolio" project, and activate the contact form on the live domain.
