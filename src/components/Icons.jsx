// Every icon on the site. <Icon label="Docker" /> looks a label up in three
// places, in order: inline brand logos, hand-drawn concept icons, then the
// Simple Icons CDN. A label that is in none of them renders nothing.

// Logos served by the Simple Icons CDN: label -> slug.
const SLUGS = {
  c: 'c', 'c++': 'cplusplus', python: 'python', javascript: 'javascript', typescript: 'typescript',
  react: 'react', sveltekit: 'svelte', 'node.js': 'nodedotjs', express: 'express',
  tailwind: 'tailwindcss', vite: 'vite', html: 'html5', css: 'css',
  mongodb: 'mongodb', mysql: 'mysql', postgresql: 'postgresql', supabase: 'supabase', firebase: 'firebase', prisma: 'prisma',
  ollama: 'ollama', 'claude code': 'claudecode', 'github copilot': 'githubcopilot', openrouter: 'openrouter',
  docker: 'docker', 'docker compose': 'docker', 'github actions': 'githubactions',
  vercel: 'vercel', render: 'render', netlify: 'netlify',
  git: 'git', github: 'github', cmake: 'cmake', sfml: 'sfml', linux: 'linux', postman: 'postman',
  'jwt auth': 'jsonwebtokens',
  leetcode: 'leetcode', codeforces: 'codeforces', instagram: 'instagram', facebook: 'facebook',
}
// These logos are (nearly) black, so ask the CDN for a light version instead.
const DARK = new Set([
  'express', 'prisma', 'ollama', 'github', 'githubcopilot', 'vercel', 'render', 'cmake', 'jsonwebtokens',
])

// Brands the CDN no longer serves (they return 404 there).
const BRANDS = {
  linkedin: {
    color: '#0A66C2',
    path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  },
  'vs code': {
    color: '#2F9BE6',
    path: 'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z',
  },
  aws: {
    color: '#FF9900',
    path: 'M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z',
  },
}

// Line icons on a 24x24 grid, for ideas that have no logo, plus the skill group
// headers. Drawn in the accent colour.
const CHAT = <path d="M4 5h16v11H10l-4 4v-4H4zM8 9h8M8 12h5" />
const LINES = {
  // concepts
  oop: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />, // a cube: an object
  dsa: ( // a binary tree
    <>
      <circle cx="12" cy="5" r="2.2" /><circle cx="6" cy="13" r="2.2" /><circle cx="18" cy="13" r="2.2" />
      <circle cx="10" cy="20" r="2.2" /><path d="M10.7 6.8L7.3 11.2M13.3 6.8l3.4 4.4M7.1 15l1.9 3.2" />
    </>
  ),
  os: <path d="M3 4h18v12H3zM9 20h6M12 16v4M7 8l2 2-2 2M11.5 12H15" />, // a terminal on a monitor
  dbms: ( // a database cylinder
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
  'computer networks': <path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4" />,
  'machine learning': ( // a small neural network
    <>
      <circle cx="5" cy="7" r="2" /><circle cx="5" cy="17" r="2" /><circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="7" r="2" /><circle cx="19" cy="17" r="2" />
      <path d="M6.7 8.1l3.6 2.8M6.7 15.9l3.6-2.8M13.7 10.9l3.6-2.8M13.7 13.1l3.6 2.8" />
    </>
  ),
  rag: ( // searching a document
    <>
      <path d="M12 21H5V3h9l4 4v3M8 8h4M8 12h3" /><circle cx="16" cy="16" r="3" /><path d="M18.2 18.2L21 21" />
    </>
  ),
  embeddings: ( // points plotted in a vector space
    <>
      <path d="M4 3v17h17M4 20l6-6" />
      <circle cx="11.5" cy="12.5" r="1.4" /><circle cx="15" cy="7" r="1.4" /><circle cx="18" cy="13" r="1.4" />
    </>
  ),
  llms: CHAT,
  llm: CHAT,
  'prompt engineering': <path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3M13 20h7" />, // a pencil

  // skill group headers
  'group:code': <path d="M8 9l-3 3 3 3M16 9l3 3-3 3" />,
  'group:window': <path d="M4 5h16v14H4zM4 9.5h16" />,
  'group:cloud': <path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.4 1.2A3.5 3.5 0 0 1 17.5 18z" />,
  'group:tool': <path d="M15 7a3.5 3.5 0 0 0-4.6 4.6L4 18l2 2 6.4-6.4A3.5 3.5 0 0 0 17 9l-2.3 2.3-1.7-1.7L15.3 7z" />,
  'group:ai': (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
    </>
  ),
  'group:concept': (
    <path d="M12 3a6 6 0 0 0-3.5 10.9c.4.3.5.7.5 1.1v1h6v-1c0-.4.1-.8.5-1.1A6 6 0 0 0 12 3zM9 19h6M10 22h4" />
  ),
}
LINES['group:database'] = LINES.dbms

export default function Icon({ label, size = 16 }) {
  const key = label.toLowerCase()
  const box = { className: 'icon', width: size, height: size }

  const brand = BRANDS[key]
  if (brand) {
    return (
      <svg {...box} viewBox="0 0 24 24" fill={brand.color} aria-hidden="true">
        <path d={brand.path} />
      </svg>
    )
  }
  if (LINES[key]) {
    return (
      <svg {...box} viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {LINES[key]}
      </svg>
    )
  }
  const slug = SLUGS[key]
  if (!slug) return null
  const src = `https://cdn.simpleicons.org/${slug}${DARK.has(slug) ? '/e6e6e6' : ''}`
  return <img {...box} src={src} alt="" loading="lazy" />
}
