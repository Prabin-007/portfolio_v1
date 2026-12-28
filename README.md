# Portfolio

A single-page portfolio with a boot-up loader and a HUD-style theme. Built with React and Vite.

## Run it locally

Requires Node.js 22 or newer.

```powershell
npm install
npm run dev
```

Open the local address that Vite prints (usually http://localhost:5173).

## Edit your content

All the text is in **`src/content/profile.js`**. Replace every `TODO`. The components only read from this file, so you do not need to touch layout code to change text.

- `profile`: name, role, bio, email, links
- `projects`: title, description, tags, repo and demo links
- `skills`: groups and items
- `timeline`: work history, newest first

## Change the look

- Colours and fonts: `src/styles/theme.css` (the `:root` block)
- Layout and animations: `src/styles/components.css`
- Loader lines and timing: `src/components/BootLoader.jsx` (`BOOT_LINES`, `BOOT_MS`)

The loader runs once per browser session. To see it again, clear `sessionStorage` or open a new tab.

## Build and deploy

```powershell
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`.

To deploy, connect this git repo to Netlify or Vercel. Netlify reads `netlify.toml`, which sets the build command and the `dist` output folder. Vercel detects Vite automatically.

## Design notes

- **No backend.** Contact is a `mailto:` link and social links, so there is nothing to host besides static files.
- **Original branding.** The theme is inspired by hero HUDs and game loaders. It uses no logos or character names from other franchises.
- **Reduced motion.** Animations stop when the visitor's system asks for reduced motion.
