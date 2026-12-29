// Seed MongoDB Atlas with Mahim Masrafi's initial 8 projects, 8 gallery photos, and About profile.
// Usage: node scripts/seed-mongo.mjs [--force]
import "dotenv/config";
import { getDb } from "../api/_lib/mongo.js";

const force = process.argv.includes("--force");

const INITIAL_PROJECTS = [
  {
    order: 0,
    slug: "papermanbd",
    title: "Papermanbd",
    subtitle: "Artisanal Notebook E-Commerce Platform",
    category: "E-Commerce",
    category_slug: "ecommerce",
    tags: "E-COMMERCE · ADMIN DASHBOARD · FULL STACK",
    description: "Premium e-commerce storefront for high-craft notebooks, engineered with a real-time inventory management dashboard and high-conversion checkout flow.",
    image: "/assets/projects/papermanbd.webp",
    live_url: "https://papermanbd.com",
    github_url: "",
    is_private: true,
    featured: true,
  },
  {
    order: 1,
    slug: "resumeguru",
    title: "ResumeGuru",
    subtitle: "AI-Powered Career & Resume Studio",
    category: "SaaS & AI",
    category_slug: "saas",
    tags: "SAAS · AI · REAL-TIME PREVIEW",
    description: "Modern AI resume builder transforming the career workflow with live split-screen typesetting, ATS optimization, and instant multi-format PDF export.",
    image: "/assets/projects/resumeguru.webp",
    live_url: "https://resume-guru.vercel.app",
    github_url: "https://github.com/ThisIsMahim/Resume-guru",
    is_private: false,
    featured: true,
  },
  {
    order: 2,
    slug: "facefusion",
    title: "FaceFusion",
    subtitle: "Real-Time Biometric & Emotion ML",
    category: "SaaS & AI",
    category_slug: "saas",
    tags: "TENSORFLOW.JS · COMPUTER VISION · AI",
    description: "Browser-native machine learning web app performing real-time facial landmark detection, emotion analysis, and liveness anti-spoofing.",
    image: "/assets/projects/facefusion.webp",
    live_url: "https://face-recognition-app-opal.vercel.app/",
    github_url: "https://github.com/ThisIsMahim/Face-Recognition-App",
    is_private: false,
    featured: true,
  },
  {
    order: 3,
    slug: "life-on-titan",
    title: "Life on Titan",
    subtitle: "Interactive 3D Planetary Exploration",
    category: "3D & WebGL",
    category_slug: "3d",
    tags: "THREE.JS · WEBGL · AI NARRATION",
    description: "Immersive 3D educational experience exploring astrobiology on Saturn's moon Titan with interactive orbital models and AI-driven narration.",
    image: "/assets/projects/titan.webp",
    live_url: "https://life-on-titan.vercel.app",
    github_url: "https://github.com/ThisIsMahim/life-on-titan",
    is_private: false,
    featured: true,
  },
  {
    order: 4,
    slug: "eyegearsbd",
    title: "EyegearsBD",
    subtitle: "Boutique Eyewear Commerce & Ops",
    category: "E-Commerce",
    category_slug: "ecommerce",
    tags: "E-COMMERCE · INVENTORY OPS · NEXT.JS",
    description: "Sophisticated eyewear retail experience paired with an integrated operations panel for live catalog, order fulfillment, and customer insights.",
    image: "/assets/projects/eyegearsbd.webp",
    live_url: "https://eyegearsbd.com",
    github_url: "",
    is_private: true,
    featured: false,
  },
  {
    order: 5,
    slug: "travelexa",
    title: "Travelexa",
    subtitle: "Luxury Travel & Booking Platform",
    category: "Commercial",
    category_slug: "commercial",
    tags: "TRAVEL · BOOKING ENGINE · UI/UX",
    description: "Conversion-focused travel agency platform featuring curated flight and hotel discovery with editorial destination storytelling.",
    image: "/assets/projects/travelexa.webp",
    live_url: "https://travelexa.vercel.app",
    github_url: "https://github.com/ThisIsMahim/travelexa_MVP",
    is_private: false,
    featured: false,
  },
  {
    order: 6,
    slug: "depotax",
    title: "Depotax",
    subtitle: "Advisory & Lead-Generation System",
    category: "Commercial",
    category_slug: "commercial",
    tags: "FINTECH ADVISORY · LEAD GEN · DESIGN",
    description: "Modern tax consultancy web platform engineered for trust, clarity, and automated client intake funnels.",
    image: "/assets/projects/depotax.webp",
    live_url: "https://depotax-mvp-seven.vercel.app/",
    github_url: "https://github.com/ThisIsMahim/depotax-mvp",
    is_private: false,
    featured: false,
  },
  {
    order: 7,
    slug: "upp-campus",
    title: "UPP Campus",
    subtitle: "University Social & Community Network",
    category: "Social",
    category_slug: "social",
    tags: "SOCIAL PLATFORM · REAL-TIME · PROFILES",
    description: "Bespoke campus social network connecting university students with real-time notifications, rich member profiles, and community feeds.",
    image: "/assets/projects/uppcampus.webp",
    live_url: "https://upp-campus.vercel.app",
    github_url: "https://github.com/ThisIsMahim/Upp-campus",
    is_private: false,
    featured: false,
  },
];

const INITIAL_PHOTOS = [
  { order: 0, title: "The Paddy Field", category: "Landscape", thumb: "/assets/gallery/thumb-gallery1.webp", full: "/assets/gallery/gallery1.webp", aspect: "wide", meta: "f/4.0 · 1/640s · ISO 100" },
  { order: 1, title: "Sunflower Valley", category: "Nature", thumb: "/assets/gallery/thumb-gallery2.webp", full: "/assets/gallery/gallery2.webp", aspect: "wide", meta: "f/2.8 · 1/1000s · ISO 100" },
  { order: 2, title: "Portrait Study", category: "Portrait", thumb: "/assets/gallery/thumb-gallery7.webp", full: "/assets/gallery/gallery7.webp", aspect: "tall", meta: "f/1.8 · 1/250s · ISO 200" },
  { order: 3, title: "The Great Catch", category: "Documentary", thumb: "/assets/gallery/thumb-gallery4.webp", full: "/assets/gallery/gallery4.webp", aspect: "standard", meta: "f/3.5 · 1/500s · ISO 160" },
  { order: 4, title: "The Boat", category: "River Study", thumb: "/assets/gallery/thumb-gallery3.webp", full: "/assets/gallery/gallery3.webp", aspect: "wide", meta: "f/2.8 · 1/320s · ISO 200" },
  { order: 5, title: "The Light of Knowledge", category: "Night", thumb: "/assets/gallery/thumb-gallery6.webp", full: "/assets/gallery/gallery6.webp", aspect: "tall", meta: "f/1.8 · 1/60s · ISO 800" },
  { order: 6, title: "Urban Life", category: "Street", thumb: "/assets/gallery/thumb-gallery8.webp", full: "/assets/gallery/gallery8.webp", aspect: "standard", meta: "f/2.0 · 1/400s · ISO 400" },
  { order: 7, title: "Looking for the Stars", category: "Astrophotography", thumb: "/assets/gallery/thumb-gallery5.webp", full: "/assets/gallery/gallery5.webp", aspect: "wide", meta: "f/2.0 · 15s · ISO 1600" },
];

const INITIAL_PROFILE = {
  _id: "main",
  bio_headline: "Engineering precision, visual resonance.",
  bio_text:
    "Full Stack Developer, Founder, and Digital Marketer specializing in scalable web platforms, AI-driven SaaS, interactive 3D graphics, and conversion-focused strategy. Currently pursuing a B.Sc. in Computer Science & Engineering while leading Skybridge Digital.",
  experience: [
    {
      period: "APR 2024 — DEC 2025",
      role: "Front End Developer",
      org: "Softenginelab",
      detail: "Architected responsive production interfaces, interactive motion systems, and component libraries for client web applications.",
    },
  ],
  ventures: [
    {
      period: "OCT 2025 — PRESENT",
      role: "Co-Founder & CEO",
      org: "Skybridge Digital",
      detail: "Leading a full-service web development and digital marketing agency crafting high-conversion platforms and growth engines.",
    },
    {
      period: "MAR 2025 — PRESENT",
      role: "Co-Founder",
      org: "Wrist Orbit",
      detail: "Built and scaled an online wristwatch retail brand with curated product presentation and digital acquisition.",
    },
    {
      period: "OCT 2024 — PRESENT",
      role: "Co-Founder",
      org: "Flan BD",
      detail: "Co-founded and operating an online personalized gifting brand delivering curated customer experiences across Bangladesh.",
    },
  ],
  education: [
    {
      period: "EXPECTED 2027",
      role: "B.Sc. in Computer Science & Engineering",
      org: "Mymensingh Engineering College",
      detail: "Mymensingh, Bangladesh · Current GPA 3.51 / 4.00",
    },
    {
      period: "COMPLETED",
      role: "Higher Secondary Certificate (HSC)",
      org: "Rajuk Uttara Model College",
      detail: "Dhaka, Bangladesh · GPA 5.00 / 5.00",
    },
  ],
  skills: [
    {
      index: "01",
      title: "Frontend & Creative Tech",
      items: [
        { name: "React / Next.js", level: 92 },
        { name: "TypeScript & JavaScript", level: 95 },
        { name: "HTML5 / Modern CSS", level: 100 },
        { name: "Three.js / WebGL2", level: 84 },
        { name: "Blood / WebAssembly", level: 82 },
      ],
    },
    {
      index: "02",
      title: "Systems & Engineering",
      items: [
        { name: "Node.js & APIs", level: 80 },
        { name: "Responsive Architecture", level: 100 },
        { name: "Git / GitHub Workflows", level: 92 },
        { name: "Problem Solving & DSA", level: 95 },
      ],
    },
    {
      index: "03",
      title: "Visual Direction & Growth",
      items: [
        { name: "Editorial Photography", level: 94 },
        { name: "UI / UX Design", level: 90 },
        { name: "Digital Marketing & Growth", level: 88 },
        { name: "Brand & Venture Strategy", level: 86 },
      ],
    },
  ],
  updatedAt: new Date(),
};

async function main() {
  const db = await getDb();
  const projects = db.collection("projects");
  const photos = db.collection("photos");
  const profile = db.collection("profile");

  if (force || (await projects.countDocuments()) === 0) {
    if (force) await projects.deleteMany({});
    await projects.insertMany(INITIAL_PROJECTS.map((p) => ({ ...p, updatedAt: new Date() })));
    console.log(`Seeded ${INITIAL_PROJECTS.length} projects.`);
  } else {
    console.log(`Projects already populated (${await projects.countDocuments()}); skipping.`);
  }

  if (force || (await photos.countDocuments()) === 0) {
    if (force) await photos.deleteMany({});
    await photos.insertMany(INITIAL_PHOTOS.map((p) => ({ ...p, updatedAt: new Date() })));
    console.log(`Seeded ${INITIAL_PHOTOS.length} gallery photos.`);
  } else {
    console.log(`Photos already populated (${await photos.countDocuments()}); skipping.`);
  }

  if (force || !(await profile.findOne({ _id: "main" }))) {
    await profile.replaceOne({ _id: "main" }, INITIAL_PROFILE, { upsert: true });
    console.log("Seeded About profile document.");
  } else {
    console.log("Profile document already exists; skipping.");
  }

  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
