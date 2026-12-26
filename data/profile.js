// data/profile.js
// Single source of truth for Navbar & Hero text, links, and image paths.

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
    appScreenshot:
      "/images/scr.webp",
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
      { id: "experience", label: "Experience" },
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

  // Contact Section — Edit your details & platform URLs here (set href to "" to hide a platform)
  contact: {
    subtitle: "Get in Touch",
    title: "Contact",
    description:
      "Open to AI & Data Science Engineering roles (remote or relocation), freelance AI products, and collaborations.",
    location: "Annaba, Algeria · Remote & Relocation",
    email: "berredjem.salah.eddine@gmail.com",
    phone: "+213 777 55 73 95",
    whatsappUrl: "https://wa.me/213777557395",
    platforms: [
      {
        id: "linkedin",
        name: "LinkedIn",
        handle: "Salah Eddine Berredjem",
        href: "https://www.linkedin.com/in/salah-eddine-berredjem-2a3953361?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      },
      {
        id: "github",
        name: "GitHub",
        handle: "@SalahBerrr1",
        href: "https://github.com/SalahBerrr1",
      },
      {
        id: "gitlab",
        name: "GitLab",
        handle: "@SalahBerr",
        href: "https://gitlab.com/SalahBerr",
      },
      {
        id: "kaggle",
        name: "Kaggle",
        handle: "Add your Kaggle handle",
        href: "https://www.kaggle.com/YOUR_USERNAME",
      },
      {
        id: "instagram",
        name: "Instagram",
        handle: "Add your Instagram handle",
        href: "https://www.instagram.com/YOUR_USERNAME",
      },
      {
        id: "gmail",
        name: "Gmail",
        handle: "berredjem.salah.eddine@gmail.com",
        href: "mailto:berredjem.salah.eddine@gmail.com",
      },
    ],
  },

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
        title: "PUI Pédagogie (BitHack 2.0) & HelFi",
        meta: "Best Pitch (1st/21) · 4th Pan-African Hackathon",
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
};
