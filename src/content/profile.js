// All the text on the site lives here. Edit this file to change the content;
// the components only render what is in here.

export const profile = {
  name: 'Prabin Prasad',
  role: 'Full-stack Developer',
  tagline:
    'I build web apps end to end — and the odd game or AI tool on the side. CSE undergrad at NIT Silchar, competitive programmer by habit.',
  bio: [
    "I'm Prabin, a Computer Science undergrad at NIT Silchar. I build full-stack web applications and AI applications, and I like taking an idea all the way from a blank repo to something deployed and usable.",
    'Away from product work I live in competitive programming — 1700+ on LeetCode, 2★ on CodeChef, and 800+ problems solved across platforms. Based in Tinsukia, Assam.',
  ],
  email: 'prabinprasad08@gmail.com',
  resumeUrl: '/resume.pdf',
  // FormSubmit form ID (from the activation email) — hides the real email and
  // relays contact-form messages to it. Activate the form via the email once
  // per domain (localhost now; again after deploying to the live URL).
  formsubmitId: '428559034dba9763b189598701055704',
  // Social profiles — shown as their own stacked list in Contact.
  socials: [
    { label: 'LinkedIn', url: 'https://linkedin.com/in/prabin-prasad-802225320' },
    { label: 'Instagram', url: 'https://instagram.com/prabin.011' },
    { label: 'Facebook', url: 'https://www.facebook.com/prabin.prasad.79/' },
  ],
  // Coding profiles — their own stacked list.
  coding: [
    { label: 'GitHub', url: 'https://github.com/Prabin-007' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/Prabin-007' },
    { label: 'Codeforces', url: 'https://codeforces.com/profile/prabin.nits' },
  ],
}

export const projects = [
  {
    title: 'ArogyaLink',
    description:
      'A rural-healthcare platform connecting ASHA workers and doctors — patient records, continuity of care, follow-ups and teleconsultation. Built for Smart India Hackathon 2026.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Prisma'],
    repo: 'https://github.com/Prabin-007/ArogyaLink-Frontend',
    demo: 'https://arogyalinkfrontend.vercel.app',
  },
  {
    title: 'HireMetrics',
    description:
      'An AI resume ATS optimizer: scores a resume against a job description, flags missing keywords and suggests fixes with LLMs (OpenRouter). Resume text parsed via PDF.js; cut review time ~60%.',
    tags: ['React', 'Node.js', 'LLM', 'OpenRouter'],
    repo: 'https://github.com/Prabin-007/HireMetrics',
    demo: 'https://hire-metrics-woad.vercel.app',
  },
  {
    title: 'Local AI Assistant',
    description:
      'A local LLM agent in Python (Ollama / qwen3:4b): token streaming, multi-step tool calling, and a RAG pipeline over policy docs with cosine-similarity retrieval and source-cited answers.',
    tags: ['Python', 'Ollama', 'RAG', 'LLM'],
    repo: 'https://github.com/Prabin-007/AI_assistant_v1',
    demo: '',
  },
  {
    title: 'Blog-Verse',
    description:
      'A MERN blogging platform with JWT auth and REST CRUD APIs, plus LLM-powered grammar correction and summarization to speed up editing.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    repo: 'https://github.com/Prabin-007/Blog-Verse',
    demo: 'https://blog-verse-pink.vercel.app',
  },
  {
    title: 'Angry Birds',
    description:
      'A 2D Angry Birds–style game in C++ with SFML: projectile physics, collision detection and level-based play, built around core OOP.',
    tags: ['C++', 'SFML', 'OOP'],
    repo: 'https://github.com/Prabin-007/ANGRY-BIRDS',
    demo: '',
  },
  {
    title: 'This Portfolio',
    description:
      'The site you are on: a game-style portfolio with a loading screen, a level map whose explorer follows your scroll, and pixel characters that comment on each section. Built without a UI or animation library.',
    tags: ['React', 'Vite', 'JavaScript', 'CSS'],
    repo: 'https://github.com/Prabin-007/portfolio_v1',
    demo: '',
  },
]

// Every item needs an icon in components/Icons.jsx.
export const skills = [
  { group: 'Languages', icon: 'code', items: ['C++', 'C', 'Python', 'JavaScript', 'TypeScript'] },
  { group: 'Web', icon: 'window', items: ['React', 'SvelteKit', 'Node.js', 'Express', 'Tailwind', 'Vite', 'HTML', 'CSS'] },
  { group: 'Databases', icon: 'database', items: ['MongoDB', 'MySQL', 'Supabase', 'Firebase', 'Prisma'] },
  { group: 'AI & Dev Tools', icon: 'ai', items: ['Ollama', 'RAG', 'Embeddings', 'LLMs', 'Prompt Engineering', 'Claude Code', 'GitHub Copilot', 'OpenRouter'] },
  { group: 'Core Concepts', icon: 'concept', items: ['OOP', 'DSA', 'OS', 'DBMS', 'Computer Networks', 'Machine Learning', 'JWT Auth'] },
  { group: 'Cloud & DevOps', icon: 'cloud', items: ['AWS', 'Docker', 'Docker Compose', 'GitHub Actions', 'Vercel', 'Render', 'Netlify'] },
  { group: 'Tools', icon: 'tool', items: ['Git', 'GitHub', 'VS Code', 'CMake', 'SFML', 'Linux', 'Postman'] },
]

// Work & leadership experience, newest first.
export const experience = [
  {
    period: '2026 ',
    title: 'Full-Stack Developer · Tecnoesis',
    place: 'NIT Silchar',
    text: "Building the official website for Tecnoesis, NIT Silchar's annual tech fest (thousands of participants): SvelteKit (Svelte 5) frontend and Supabase backend/auth, with event registration, scheduling and an admin dashboard.",
  },
  {
    period: 'Leadership',
    title: 'NIT-CIT Head · Gyansagar',
    place: 'Social Service Club, NIT Silchar',
    text: 'Led a 2-month computer-literacy program for underprivileged students and villagers (typing, MS Office, email) — scheduling, instruction and exams; graduates secured typist and data-entry jobs.',
  },
]

// Newest first.
export const education = [
  {
    period: '2024 – 2028',
    title: 'B.Tech · Computer Science & Engineering',
    place: 'NIT Silchar',
    text: 'CGPA 8.70. Focus on systems, data structures and full-stack development.',
  },
  {
    period: '2022 – 2024',
    title: 'Higher Secondary (HSC)',
    place: 'Tinsukia College, Assam',
    text: 'Science stream — 81.33%.',
  },
]

// `kind` picks the pixel icon from HOBBY_ICONS in Sections.jsx.
export const hobbies = [
  {
    kind: 'gaming',
    title: 'Gaming',
    text: 'A lifelong gamer — it is where the love of building interactive things started. Happiest with a controller and a world to get lost in.',
  },
  {
    kind: 'cinema',
    title: 'Cinephile',
    text: 'A dedicated film watcher. I pay attention to how stories are built, shot and paced, and borrow that sense of craft in what I make.',
  },
  {
    kind: 'travel',
    title: 'Travelling',
    text: 'I like seeing new places, trying the local food and meeting people along the way. Time away from the screen is often when the best ideas show up.',
  },
]

// Things I'm currently learning / going deeper on.
export const exploring = [
  {
    title: 'Cybersecurity',
    text: 'Digging into security fundamentals — how systems break, and how to defend them.',
  },
  {
    title: 'Machine Learning',
    text: 'Working through the maths and the models behind ML, from the ground up.',
  },
  {
    title: 'System Design',
    text: 'Studying how large systems are architected to scale and stay reliable.',
  },
  {
    title: 'Problem solving',
    text: 'Sharpening algorithms with regular practice on LeetCode, Codeforces and CodeChef.',
  },
]
