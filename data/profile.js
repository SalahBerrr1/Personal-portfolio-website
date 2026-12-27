// data/profile.js
// Single source of truth for Navbar, Hero & LinkedIn section content.

export const profile = {
  // Identity
  firstName: "Salah Eddine",
  lastName: "BERREDJEM",
  name: "Salah Eddine BERREDJEM",
  shortName: "Salah BERREDJEM",
  title1: "AI engineer &",
  title2: "Web developer.",
  tagline:
    "AI Engineer experienced in building AI solutions, Deep Learning, and real-time web applications. I build AI products end to end, from the model to a deployed app people actually use. I love being in competitive environments and pushing my limits.",
  description:
    "Focused on Deep Learning, Computer Vision, LLMs, Data Pipelines, and Systems Engineering — shipping production-ready AI and web applications with Python, TensorFlow, FastAPI, Next.js, and Supabase. Open to AI & Data Science Engineering roles, remote or relocation.",

  // Image paths (update these paths anytime)
  images: {
    photo: "/images/pczoom.webp",
    // Export page 1 of your resume as PNG/WebP (e.g. "/images/resume-page-1.webp")
    // When empty, a clean printed-paper resume preview is rendered automatically.
    resumePage1: "/images/resume.webp",
    // app screenshot shown inside the overlapping phone frame
    appScreenshot: "/images/scr.webp",
  },

  // Links
  links: {
    resumePdf: "/Salah-Berredjem_resume.pdf",
    linkedin:
      "https://www.linkedin.com/in/salah-eddine-berredjem-2a3953361?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    github: "https://github.com/SalahBerrr1",
    gitlab: "https://gitlab.com/SalahBerr",
    dashLive: "https://dash-analysis.vercel.app/",
    university: "https://www.univ-annaba.dz/en/",
  },

  // Navbar
  nav: {
    links: [
      { id: "about", label: "About" },
      { id: "project", label: "Projects" },
      { id: "media", label: "Media" },
      { id: "contact", label: "Contact" },
    ],
    ctaLabel: "Download CV",
  },

  // Hero Buttons
  heroCtas: {
    viewCvLabel: "View CV",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },

  // From LinkedIn Section — Official LinkedIn embed URLs (leave [] to hide the section)
  linkedinSection: {
    subtitle: "Recent Posts",
    title: "From LinkedIn",
    followLabel: "Follow on LinkedIn",
  },
  linkedinPosts: [
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7539110032865484800",
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7532813873930969088",
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7470490717908422656",
  ],

  // Fallback content rendered inside the paper sheet until images.resumePage1 is set
  resumePreview: {
    email: "berredjem.salah.eddine@gmail.com",
    location: "Annaba, Algeria",
    summary:
      "AI & Data Science Engineer building end-to-end AI products — from deep learning & computer vision models to deployed web applications.",
    highlights: [
      {
        title: "Dash — AI Client Reporting SaaS",
        meta: "Founder · Next.js, Supabase, Groq",
      },
      {
        title: "OSCAR — Restaurant Management & QR Ordering",
        meta: "Live Client · Next.js, Supabase Realtime",
      },
      {
        title: "Emotion Detection AI",
        meta: "CNN, TensorFlow.js, MediaPipe",
      },
      {
        title: "CampusFlow & HelFi",
        meta: "BitHack 2.0 · 4th Pan-African Hackathon",
      },
    ],
    skills: [
      "Python",
      "TensorFlow",
      "Computer Vision",
      "LLMs",
      "FastAPI",
      "Next.js",
      "Supabase",
    ],
    education: "State Engineering Degree in Data Science — Badji Mokhtar Univ.",
  },

  // Languages Section — Set cefr to "A1" | "A2" | "B1" | "B2" | "C1" | "C2" to fill the 6-box bar
  languagesTitle: "Languages",
  languages: [
    {
      name: "Arabic",
      level: "Native",
      cefr: "C2",
    },
    {
      name: "English",
      level: "Fluent",
      cefr: "C1",
    },
    {
      name: "French",
      level: "Advanced",
      cefr: "B1",
    },
  ],
};
