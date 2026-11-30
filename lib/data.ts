export const profile = {
  name: "Yash Shinde",
  title: "Full-Stack Developer (AI/ML)",
  roles: ["Full-Stack Developer", "AI/ML Developer", "LLM App Builder"],
  location: "Nashik, Maharashtra, India",
  tagline: "I build web apps with AI inside them: LLM pipelines, face recognition, and the React and FastAPI around them.",
  email: "yashshinde.tech@gmail.com",
  github: "https://github.com/Shindeyashtech",
  linkedin: "https://www.linkedin.com/in/yashshinde-tech",
  resume: "", // TODO: put resume.pdf in /public and set "/resume.pdf"
  openToWork: true,
};

export const about = [
  "I'm an MCA graduate from K.K. Wagh Institute (Nashik) who builds full-stack apps and adds AI features to them.",
  "My projects cover a live sales-call coaching tool built on Groq Whisper and Llama, a face-recognition pipeline in PyTorch, and a real-time turf booking platform. I recently finished an internship at Zenith Fusion Smart Machines, and co-authored a paper now under review at IET Blockchain.",
];

export const education = [
  { degree: "MCA (Master of Computer Applications)", school: "K.K. Wagh Institute of Engineering Education and Research", short: "KKWIEER", years: "2024 – 2026", grade: "CGPA 7.54 (69.67%)" },
  { degree: "BCA (Bachelor of Computer Applications)", school: "BYK College of Commerce, Nashik", short: "BYK", years: "2020 – 2023", grade: "SGPA 7.17" },
];

export const experience = [
  {
    title: "Full Stack Developer Intern", company: "Zenith Fusion Smart Machines LLP", dates: "Jan 2026 – Jul 2026", where: "Hybrid, Nashik", current: false,
    points: [
      "Built full-stack web apps with React.js, Python, FastAPI and MongoDB.",
      "Designed and integrated REST APIs between frontend and backend.",
      "Built responsive React interfaces with reusable components, forms, dashboards and charts.",
      "Integrated LLM APIs (Groq Whisper and Llama, Gemini, Ollama) for AI-powered features.",
    ],
    tools: ["React", "Python", "FastAPI", "MongoDB Atlas", "Groq", "Gemini", "Ollama"],
  },
];

export type Project = { id: string; name: string; tagline: string; description: string; tools: string[]; repo: string; live?: string; note?: string; team: string[] };
export const projects: Project[] = [
  {
    id: "sales-ai", name: "Sales.AI", tagline: "Sales call recordings in, coaching insights out.",
    description: "A SaaS web app that transcribes B2B sales calls with Groq Whisper Large V3, then uses Llama 3.3 70B to extract sentiment, objections, strengths and weaknesses, and personal coaching tips. Includes charts, PDF export and an in-page chatbot.",
    tools: ["React", "Zustand", "Recharts", "FastAPI", "Groq", "MongoDB Atlas"],
    repo: "https://github.com/Shindeyashtech/Sales.AI", live: "https://salesai-rosy.vercel.app", team: [],
  },
  {
    id: "facefolio", name: "Facefolio.AI", tagline: "Face recognition that learns new people without retraining.",
    description: "A FastAPI backend that detects faces with MTCNN, computes 512-d embeddings with InceptionResnetV1, and matches by cosine distance. Unknown faces are labelled once, then photos are sorted into per-person folders.",
    tools: ["Python", "FastAPI", "PyTorch", "facenet-pytorch"],
    repo: "https://github.com/Shindeyashtech/ML-Project", team: ["Aniket Pitre"],
  },
  {
    id: "turfarena", name: "TurfArena", tagline: "Find a turf, book it, and play: teams and matches in one place.",
    description: "A booking platform for sports turfs with owner management, matchmaking, team management and real-time chat. JWT and Google OAuth sign-in. Standard checkout is a mock payment.",
    tools: ["React", "Tailwind", "Node.js", "Express", "MongoDB", "Socket.IO"],
    repo: "https://github.com/Shindeyashtech/TurfArena", live: "https://turf-arena-sigma.vercel.app", team: [],
  },
];

export const skills = [
  { group: "Languages", items: [["Python", "daily"], ["Java", "familiar"], ["SQL", "daily"], ["JavaScript", "daily"]] },
  { group: "AI / ML", items: [["PyTorch", "daily"], ["Face recognition", "daily"], ["LLM APIs (Groq, Gemini, Ollama)", "daily"], ["Prompt engineering", "daily"], ["RAG", "familiar"]] },
  { group: "Web", items: [["React", "daily"], ["FastAPI", "daily"], ["Flask", "familiar"], ["Django", "familiar"], ["Node/Express", "familiar"], ["MongoDB", "daily"], ["Socket.IO", "familiar"]] },
  { group: "Tools", items: [["Git / GitHub", "daily"], ["Vercel", "daily"], ["Render", "familiar"]] },
] as const;

export const papers = [
  { title: "A Scalable Framework for Tokenizing Verified Solar Carbon Credits as NFTs via Chainlink Oracles", venue: "IET Blockchain", status: "Submitted, under review", date: "24 May 2026", id: "BLC-2026-05-0131", coauthors: ["Kaushal Waray", "Aniket Pitre", "Janhavi Lindait", "Poonam Fegade", "Vandana Bagal"] },
];

export const certifications = [1, 2, 3, 4].map((n) => ({ title: `Certification ${n}`, issuer: "", year: "" })); // TODO: real names, issuers, years

export const posts = [
  { id: "7451547596894126080", urn: "ugcPost", title: "" },
  { id: "7447518822556704769", urn: "ugcPost", title: "" },
  { id: "7438801347782803456", urn: "ugcPost", title: "" },
  { id: "7443146150586642434", urn: "share", title: "" },
]; // embed: https://www.linkedin.com/embed/feed/update/urn:li:<urn>:<id>?collapsed=1
export const contactFormUrl = process.env.NEXT_PUBLIC_CONTACT_FORM_URL ?? "";

export const stats = [
  { v: String(projects.length), l: "projects shipped" },
  { v: String(papers.length), l: "paper under review" },
  { v: String(certifications.length), l: "certifications" },
  { v: String(experience.length), l: "internship" },
];
