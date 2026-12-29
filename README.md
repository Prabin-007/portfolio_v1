# Portfolio

A single-page portfolio with a game-style title screen, a level-map background and pixel characters. Built with React and Vite.

## Run it locally

Requires Node.js 22 or newer.

```powershell
npm install
npm run dev
```

Open the local address that Vite prints (usually http://localhost:5173).

## Edit your content

All the text is in **`src/content/profile.js`**. The components only read from this file, so you do not need to touch layout code to change text.

- `profile`: name, role, bio, email, résumé, social and coding links
- `projects`: title, description, tags, repo and demo links
- `skills`: groups and items. A new item also needs an icon in `src/components/Icons.jsx`
- `experience`, `education`: newest first
- `exploring`, `hobbies`: short cards

## Change the look

- Colours and fonts: `src/styles/theme.css` (the `:root` block)
- Layout and animations: `src/styles/components.css`
- Loading time: `LOAD_MS` in `src/components/Hero.jsx`. It plays on every page load, and any key or click skips it.

## Build and deploy

```powershell
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`.

To deploy, connect this git repo to Netlify or Vercel. Netlify reads `netlify.toml`, which sets the build command and the `dist` output folder. Vercel detects Vite automatically.

## Design notes

- **No backend.** The contact form posts to FormSubmit, which emails the message. Each new domain needs one activation: send a test message, then click the link in the email.
- **Reduced motion.** Animations stop when the visitor's system asks for reduced motion.
