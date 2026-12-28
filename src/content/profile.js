// All the text on the site lives here. Edit this file to change the content;
// the components only render what is in here.

export const profile = {
  name: 'Prabin Prasad',
  role: 'Full-stack Developer',
  tagline:
    'I build web apps end to end — and the odd game or AI tool on the side. CSE undergrad at NIT Silchar, competitive programmer by habit.',
  bio: [
    "I'm Prabin, a Computer Science undergrad at NIT Silchar. I build full-stack web applications, and I like taking an idea all the way from a blank repo to something deployed and usable.",
    'Away from product work I spend time on data structures and competitive programming, which keeps the problem-solving sharp. Based in Tinsukia, Assam.',
  ],
  email: 'prabinprasad08@gmail.com',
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

// Contact form delivery. Get a FREE access key at https://web3forms.com
// (just enter your email — no signup, no server needed). Paste it here and the
// form starts emailing you every submission. Left blank, the form is disabled.
export const contact = {
  web3formsKey: '',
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
    title: 'Local AI Assistant',
    description:
      'A local AI assistant built from scratch, running models through Ollama (qwen3:4b) — no cloud API needed.',
    tags: ['Python', 'Ollama', 'LLM'],
    repo: 'https://github.com/Prabin-007/AI_assistant_v1',
    demo: '',
  },
  {
    title: 'Blog-Verse',
    description:
      'A blogging platform on the MERN stack: authentication, post creation and a live deployment.',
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
]

export const skills = [
  { group: 'Languages', icon: 'code', items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript'] },
  { group: 'Frontend', icon: 'window', items: ['React', 'SvelteKit', 'Tailwind', 'Vite', 'HTML', 'CSS'] },
  { group: 'Backend', icon: 'server', items: ['Node.js', 'Express', 'FastAPI'] },
  { group: 'Data & Cloud', icon: 'database', items: ['MongoDB', 'MySQL', 'Supabase', 'Firebase', 'Prisma'] },
  { group: 'Tools', icon: 'tool', items: ['Git', 'Linux', 'Postman', 'VS Code'] },
]

// Newest first.
export const education = [
  {
    period: '2024 – 2028',
    title: 'B.Tech · Computer Science & Engineering',
    place: 'NIT Silchar',
    text: 'Undergraduate degree, with a focus on systems, data structures and full-stack development.',
  },
  {
    period: 'TODO',
    title: 'Higher Secondary',
    place: 'TODO — your school',
    text: 'TODO — stream, board and anything worth noting. Edit or delete this entry.',
  },
]

// `kind` picks the pixel icon in Sections.jsx: 'gaming' or 'cinema'.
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
