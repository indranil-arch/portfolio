/**
 * ALL EDITABLE CONTENT LIVES HERE.
 *
 * Anything marked `review: true` (or status "To be confirmed") could not be verified
 * from public sources and is shown on the site with a subtle "pending" marker.
 * Remove the flag once you have confirmed the details.
 */

export const site = {
  name: "Indranil Guria",
  // Set your public contact email. Leave "" to hide email-based CTAs (no email is invented).
  email: "",
  // Availability badge. Set show:false to hide. Keep wording truthful.
  availability: { show: true, label: "Open to interesting conversations" },
  eyebrow: "Independently curious. Community driven.",
  heroLine1: "Hey, I'm Indranil.",
  heroLine2: "I build, explore & connect.",
  heroDescription:
    "I'm a developer, AI enthusiast, and technology community builder from India. I enjoy turning ideas into projects, exploring emerging technologies, and bringing people together through meaningful technology experiences.",
};

export type SocialKey = "linkedin" | "github" | "instagram" | "x" | "medium" | "youtube" | "telegram";

export const socials: { key: SocialKey; label: string; url: string }[] = [
  { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/indranil-guria-/" },
  { key: "github", label: "GitHub", url: "https://github.com/indranil-arch" },
  { key: "instagram", label: "Instagram", url: "https://www.instagram.com/ind_ranil94/" },
  { key: "x", label: "X", url: "https://x.com/Guria_Indranil" },
  { key: "medium", label: "Medium", url: "https://medium.com/@indranilguria312" },
  { key: "youtube", label: "YouTube", url: "https://www.youtube.com/@Indranil94001" },
  { key: "telegram", label: "Telegram", url: "https://t.me/Indr_ranil94" },
];

export const url = (k: SocialKey) => socials.find((s) => s.key === k)!.url;

/** Photographs: drop files into /public/photos with these names (see public/photos/README.md). */
export const photos = {
  hero: { src: "/photos/hero.jpg", alt: "Indranil Guria — golden-hour portrait in a blazer" },
  about: { src: "/photos/about.jpg", alt: "Indranil Guria — portrait in a black T-shirt" },
  workshop: { src: "/photos/workshop.jpg", alt: "Indranil Guria — workshop photo" },
  podium: { src: "/photos/podium.jpg", alt: "Indranil Guria speaking at a podium" },
  conference: { src: "/photos/conference.jpg", alt: "Indranil Guria at a conference" },
  beyondCode: { src: "/photos/beyond-code-1.jpg", alt: "Indranil Guria — beyond code gallery" },
  gallery5: { src: "/photos/gallery-1.jpg", alt: "Indranil Guria — gallery photograph" },
  gallery6: { src: "/photos/gallery-2.jpg", alt: "Indranil Guria — gallery photograph" },
};

export const pillars = [
  { id: "build", title: "Build", body: "Software development, web applications, AI experiments, and practical projects.", tone: "orange" },
  { id: "explore", title: "Explore", body: "Artificial Intelligence, Machine Learning, Agentic AI, cloud technologies, and emerging tools.", tone: "violet" },
  { id: "connect", title: "Connect", body: "Developer communities, networking, collaborations, and knowledge sharing.", tone: "blue" },
  { id: "organize", title: "Organize", body: "Technology events, workshops, hackathons, team coordination, and community activities.", tone: "sand" },
] as const;

export const about = {
  degree: "B.Tech, Computer Science & Engineering — AI & ML",
  university: "Brainware University, West Bengal, India",
  status: "Third year · Expected graduation 2028",
  paragraphs: [
    "I'm a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. My interests go beyond writing code. I enjoy exploring new technologies, building digital products, participating in developer communities, and creating opportunities for people to learn and collaborate.",
    "From software development and AI experiments to organizing technology events and supporting community initiatives, I enjoy being involved in different parts of the technology ecosystem.",
    "I'm continuously learning, building, experimenting, and connecting with people who share a passion for technology.",
  ],
};

export type ProjectStatus = "Live" | "Completed" | "In Progress" | "Prototype" | "Concept" | "To be confirmed";

export interface Project {
  title: string;
  status: ProjectStatus;
  problem?: string;
  summary?: string;
  contribution?: string;
  stack?: string[];
  repo?: string;
  demo?: string;
  screenshot?: string; // e.g. "/projects/gradeassist.png" — only add real screenshots
  review: boolean;
}

/**
 * Verified against github.com/indranil-arch on 12 Dec 2026: only "Piggy-Bank" is an original
 * repository (it currently contains just a README). The other entries have NO public repository
 * under this account, so descriptions/status are intentionally left blank until you supply them.
 */
export const projects: Project[] = [
  { title: "GradeAssist AI", status: "To be confirmed", review: true },
  { title: "Real-Time Disaster Intelligence Platform", status: "To be confirmed", review: true },
  
  { title: "Rapid Crisis Response", status: "To be confirmed", review: true },
  {
    title: "Piggy Bank Android Application",
    status: "To be confirmed",
    repo: "https://github.com/indranil-arch/Piggy-Bank",
    review: true,
  },
  { title: "Personal Expense Tracker", status: "To be confirmed", review: true },
];

export const techGroups: { title: string; kind: "Skill" | "Learning" | "Interest"; items: string[] }[] = [
  { title: "Programming", kind: "Skill", items: ["HTML", "CSS", "JavaScript", "Python"] },
  { title: "Development", kind: "Skill", items: ["Flutter", "Web development"] },
  { title: "Artificial Intelligence", kind: "Interest", items: ["Artificial Intelligence", "Machine Learning", "Generative AI", "Agentic AI", "Multi-Agent Workflows"] },
  { title: "Cloud", kind: "Learning", items: ["Google Cloud", "AWS fundamentals", "Linux fundamentals"] },
  { title: "Design", kind: "Learning", items: ["UI/UX fundamentals", "Creative tools", "Digital design"] },
];

export interface Role {
  org: string;
  role: string;
  note?: string;
  area?: string[];
  review?: boolean;
}

export const roles: Role[] = [
  { org: "Google Student Ambassador", role: "Student Ambassador · 2026", area: ["Community engagement", "Event management"] },
  { org: "IEEE Student Branch, Brainware University", role: "Vice Chairman", area: ["Team coordination", "Event logistics"] },
  { org: "Technology Club, Brainware University", role: "Treasurer", area: ["Sponsorship coordination", "Team coordination"] },
  { org: "React Kolkata", role: "Core Team / Community Champion", area: ["Community engagement", "Event management"] },
  { org: "SAP Inside Track Kolkata", role: "Core Team Member", area: ["Event logistics", "Public relations"] },
  { org: "LEO — League of Event Organizers", role: "Community Manager", area: ["Community engagement", "Social media marketing"] },
  { org: "Mindreach Academy", role: "Core Team Member", area: ["Team coordination", "Public relations"] },
];

export const communities = ["GDG Kolkata", "GDG on Campus", "Friends of Figma"];

export const contributionAreas = [
  "Event management",
  "Public relations",
  "Team coordination",
  "Sponsorship coordination",
  "Social media marketing",
  "Community engagement",
  "Event logistics",
];

export interface EventEntry {
  title: string;
  organizer: string;
  role: string; // keep "Role to be confirmed" until verified
  date: string;
  description: string;
  tech?: string[];
  photo?: { src: string; alt: string };
  link?: string;
  review: boolean;
}

export const events: EventEntry[] = [
  {
    title: "Gemini Product Trial & Creative AI Workshop",
    organizer: "Indranil Guria",
    role: "Lead Organizer",
    date: "September 2026",
    description: "A hands-on session exploring Gemini and creative uses of AI.",
    tech: ["Gemini", "Generative AI"],
    photo: photos.podium,
    review: true,
  },
  {
    title: "Google I/O Extended 2026",
    organizer: "GDG Kolkata / Brainware University",
    role: "Tech Club Organizers",
    date: "August 1, 2026",
    description: "Community viewing and discussion of Google's developer announcements.",
    tech: ["Google", "Android", "AI"],
    photo: photos.conference,
    review: true,
  },
  {
    title: "Smart India Hackathon 2026 — internal event",
    organizer: "Brainware University",
    role: "Event Coordination & Logistics ",
    date: "September 8th – 12th, 2026 ",
    description: "Internal round of the national hackathon.",
    review: true,
  },
  {
    title: "Arduino Edge AI Hackathon / IEEE Day",
    organizer: "IEEE Student Branch, Brainware University",
    role: "Event Coordination & Logistics",
    date: "October 6, 2026",
    description: "Hackathon and IEEE Day activities.",
    tech: ["Arduino", "Edge AI"],
    review: true,
  },
  { title: "Build with AI Bootcamp", organizer: "Indranil Guria", role: "Lead Organizer ", date: "Date to be confirmed", description: "Details pending.", review: true },
  { title: "AWS Builder events", organizer: "BBrainware University", role: "Event Coordination & Logistics", date: "Date to be confirmed", description: "Details pending.", review: true },
  
  { title: "React Kolkata community events", organizer: "React Kolkata", role: "Core Team / Community Champion", date: "Ongoing", description: "Community meetups and events with the React Kolkata team.", tech: ["React"], link: "https://reactkolkata.com", review: false },
];

export const creative = [
  { title: "Technology content", note: "Articles on Medium", href: url("medium") },
  { title: "Video", note: "YouTube channel", href: url("youtube") },
  { title: "Reels & event coverage", note: "Instagram", href: url("instagram") },
  { title: "Threads & updates", note: "X", href: url("x") },
  { title: "Community channel", note: "Telegram", href: url("telegram") },
  { title: "Creative AI experiments", note: "Coming soon", href: undefined as string | undefined },
];
