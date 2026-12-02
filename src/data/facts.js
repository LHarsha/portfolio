// The only place facts live. Source: the resume. Never add anything that isn't there.

export const person = {
  name: 'Harsha Lolewar',
  firstName: 'Harsha',
  city: 'Hyderabad',
  region: 'Telangana, India',
  email: 'harshawork002@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harsha-lolewar',
  github: 'https://github.com/LHarsha',
  resume: '/Harsha_Lolewar_Resume.pdf',
  seeking: 'Internships in AI/ML, software development and related fields, plus freelance work',
  availability: 'Open to roles and freelance',
  interests: ['Guitar', 'Gym'],
  languages: ['English', 'Telugu', 'Hindi'],
};

export const education = {
  degree: 'BSc Computer Science',
  specialization: 'Cognitive Systems',
  school: 'Loyola Academy, Hyderabad',
  years: '2025–2028',
  cgpa: '8.1/10',
};

export const projects = [
  {
    slug: 'sync-or-solo',
    name: 'Sync or Solo',
    kind: 'Real-time multiplayer party game',
    live: 'https://sync-or-solo.harshalolewar002.workers.dev/',
    repo: 'https://github.com/LHarsha/Sync-or-Solo',
    summary:
      'A party game for 2–8 players on their phones. Everyone answers the same prompt, then bets on matching the crowd (Sync) or standing alone (Solo).',
    details: [
      'React + WebSockets for live, room-based play with 4-letter room codes',
      'Deployed on Cloudflare Workers',
      'No accounts or installs; idle rooms expire after 30 minutes',
    ],
    stack: ['React', 'WebSockets', 'Cloudflare Workers'],
  },
  {
    slug: 'bugloop',
    name: 'BugLoop',
    kind: 'AI debugging knowledge assistant',
    live: 'https://bugloop-ai-debugging-knowledge-assistant.ai.studio/',
    repo: null, // built in Google AI Studio, no public repo
    summary:
      'An AI debugging workbench for student developers, vibe-coded in Google AI Studio for the Handshake AI Skill Studio mission.',
    details: [
      'Diagnoses errors step by step',
      'Saves confirmed fixes to a local knowledge base (IndexedDB)',
      'Turns repeated error patterns into reusable debugging rules',
    ],
    stack: ['Google AI Studio', 'IndexedDB'],
  },
  {
    slug: 'solar-system',
    name: 'Solar System',
    kind: 'Interactive 3D Solar System',
    live: 'https://solar-3js.pages.dev/',
    repo: 'https://github.com/LHarsha/Solar-3js',
    summary:
      'A 3D model of the Solar System you can travel through. Every planet sits where it really is today, and Earth turns with the real clock.',
    details: [
      "Planet positions calculated for the current date from JPL's orbital elements",
      'Fly to the Sun, all eight planets and thirteen major moons, and visit landmarks on their surfaces',
      'NASA fact sheets with live distances from the Sun and Earth',
    ],
    stack: ['React', 'Three.js (React Three Fiber)', 'GLSL shaders', 'Zustand'],
  },
  {
    slug: 'raft-failure-lab',
    name: 'Raft Failure Lab',
    kind: 'Distributed-systems fault simulator',
    live: 'https://raft-failure-lab.pages.dev/#scenario=leader_crash&seed=0&lo=150&hi=300',
    repo: 'https://github.com/LHarsha/Raft-Failure-Lab',
    summary:
      'Inject delays, crashes, duplicate messages and partitions into a 5-node Raft cluster, and see exactly how it fails, or doesn’t.',
    details: [
      'Deterministic simulator: every run is exactly repeatable from its seed',
      'An invariant checker flags any broken Raft safety rule down to the exact event',
      'Pure Python, running in the browser through Pyodide (WebAssembly)',
    ],
    stack: ['Python', 'Pyodide (WebAssembly)', 'JavaScript', 'GitHub Actions'],
  },
  {
    slug: 'telugu-llm-eval',
    name: 'Telugu LLM Eval',
    kind: 'Telugu benchmark for LLMs',
    live: 'https://telugu-llm-eval.pages.dev/',
    repo: 'https://github.com/LHarsha/Telugu-LLM-Eval',
    summary:
      'A benchmark of how well LLMs handle real Telugu: 30 questions, each checked by a native speaker, with a public leaderboard.',
    details: [
      'Tests cultural knowledge of Telangana and Andhra, code-mixed Telugu–English (in Telugu script and Romanized), and reading comprehension',
      'First results: Gemma 4 31B scores 93% and Gemini 3.5 Flash-Lite 87%, against 17% for random guessing; cultural knowledge was Flash-Lite’s weakest area (70%)',
      'Strict scoring with Telugu-aware answer matching and 95% bootstrap confidence intervals; an LLM judge is reported separately',
    ],
    stack: ['Python', 'Gemini API', 'OpenAI-compatible APIs', 'GitHub Actions', 'Cloudflare Pages'],
  },
  {
    slug: 'voice-agent',
    name: 'Voice Agent',
    kind: 'Voice assistant for Android',
    live: null,
    repo: 'https://github.com/LHarsha/voice-agent-android',
    summary:
      'A Siri-style voice assistant for Android: a glowing orb pops up over any app, listens, and does what you ask.',
    details: [
      'Handles 12 kinds of command: calls, texts, alarms, reminders, calendar, music, phone controls, maps, facts, math, conversions and notes',
      'Simple commands run instantly on the phone; an optional Gemini mode turns free-form speech into an action, and falls back to offline mode without a network',
      'Matches contact and app names loosely, understands times like “tomorrow at 7:30 pm”, and keeps reminders through a reboot',
    ],
    stack: ['Java', 'Android', 'Speech recognition', 'Text-to-speech', 'Gemini API', 'GitHub Actions'],
  },
  {
    slug: 'mochi',
    name: 'Mochi',
    kind: 'Doomscrolling pet',
    live: null,
    repo: 'https://github.com/LHarsha/end-doom-scroll',
    summary:
      'A tiny pet that wanders along the bottom of your feed and closes the tab when you’ve been doomscrolling too long.',
    details: [
      'Shows up on Instagram Reels, TikTok, YouTube Shorts, Facebook, X and Reddit; a bar under it fills with every swipe',
      'At 75% it starts sweating and nagging; at 100% it climbs the wall, boops a big red × and closes the tab',
      'A Chrome, Edge or Brave extension, plus an Android app that draws the same pet over the Instagram app',
    ],
    stack: ['JavaScript', 'Chrome extension (Manifest V3)', 'Java', 'Android accessibility service'],
  },
  {
    slug: 'groundrag',
    name: 'GroundRAG',
    kind: 'Research paper, co-author',
    live: null,
    repo: null,
    summary: 'Co-author of a research paper. It’s unpublished.',
    details: [],
    stack: [],
  },
];

// Grouped by year. Only the 8–9 Jan hackathon has a known date, so entries within a year don't
// claim an order beyond that.
export const labLog = [
  {
    year: '2025',
    entries: [
      { when: '2025–2028', what: 'BSc Computer Science, Cognitive Systems', where: 'Loyola Academy, Hyderabad', note: 'CGPA 8.1/10' },
      { when: 'From July 2025', what: 'AI & ML with Drone Tech program', where: 'TiHAN IIT Hyderabad × Masai', note: 'Completed, with certificate' },
      { when: 'First semester', what: 'Music Club member', where: 'Loyola Academy' },
    ],
  },
  {
    year: '2026',
    entries: [
      { when: '8–9 Jan', what: '2-day state-level hackathon', where: 'Loyola Academy' },
      { when: '2026', what: '1st Prize, Brain Rush & Technoverse', where: 'TECHXCELERATE, Loyola Academy', prize: true },
      { when: '2026', what: "SPEC'S Industry Hack 2026", where: "St. Peter's Engineering College", note: 'National-level, 24 hours, team of 2: frontend and bug fixing' },
      { when: '2026', what: 'Handshake AI Skill Studio', where: 'Handshake', note: 'Built BugLoop and designed a Halloween-themed logo' },
    ],
  },
];

export const toolkit = {
  Languages: ['Python', 'Java', 'C', 'SQL', 'JavaScript'],
  Web: ['React', 'WebSockets', 'Three.js', 'GLSL shaders', 'Pyodide', 'Cloudflare Workers'],
  Mobile: ['Android (Java)', 'Speech recognition', 'Text-to-speech'],
  'AI / ML': ['LLM evaluation', 'Prompt engineering', 'Gemini API'],
  'Data & tools': ['MySQL', 'IndexedDB', 'pytest', 'Git', 'GitHub Actions', 'VS Code'],
};

// Harsha's three statements, in his own words (headlines cut from his sentences, picked by him
// on 2026-10-24; follow-ups are his sentences, trimmed). Don't rewrite them.
export const statements = {
  working: {
    lead: 'I build a ',
    key: 'working',
    tail: ' version, then keep improving it.',
    more: 'I usually start by understanding the problem I want to solve, then research and break it into smaller parts. I like experimenting with different tools, including AI, but I also want to understand how things work rather than just rely on generated code.',
  },
  useful: {
    line1: ['AI can help you build ', 'faster', '.'],
    line2: ["That doesn't make it ", 'useful', '.'],
    more: 'People sometimes focus too much on using the newest AI tools and forget about the actual problem they’re trying to solve. Understanding the fundamentals, testing your work, and knowing why something works are just as important as using AI.',
  },
  easier: {
    lead: 'I want things to genuinely become ',
    key: 'easier',
    tail: '.',
    more: 'I want to build things that are practical, easy to use, and genuinely helpful to the people who use them.',
  },
};
