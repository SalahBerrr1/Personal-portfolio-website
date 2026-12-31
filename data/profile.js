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

  logo: {
    meaning:
      "The logo is a B for Berredjem, which also reads as an S for Salah. Its infinity-like loop stands for creativity with no limits. It is drawn in a flowing, handwritten signature style.",
  },

  // Chatbot Assistant
  assistant: {
    name: "Sala",
    headerTitle: "Sala · AI assistant",
    greeting: "Hi, I'm Sala, Salah's AI assistant. Ask me about his work.",
    bubbleText: "Hi, I'm Sala, Salah's AI assistant. Ask me if you need help!",
    avatar: "/images/blogoW.webp",
    // Switch between "/images/salah-wave.jpg" (your 3D avatar) and "/images/sala-wave.jpg" (Sala)
    buttonAvatar: "/images/avatars/sala-wave.webp",
  },

  // Image paths (update these paths anytime)
  images: {
    photo: "/images/esaa/IMG_7714.webp",
    // Export page 1 of your resume as PNG/WebP (e.g. "/images/resume-page-1.webp")
    // When empty, a clean printed-paper resume preview is rendered automatically.
    resumePage1: "/images/resume.webp",
    // app screenshot shown inside the overlapping phone frame
    appScreenshot: "/images/scren.png",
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
    ctaLabel: "View CV",
  },

  // Hero Buttons
  heroCtas: {
    viewCvLabel: "View CV",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },

  // Languages Section
  languagesTitle: "Languages",
  languages: [
    {
      name: "Arabic",
      level: "Native",
      percent: 100,
    },
    {
      name: "English",
      level: "C1",
      percent: 83,
    },
    {
      name: "French",
      level: "B1",
      percent: 50,
    },
  ],

  // Education (shown below Languages in the About left column)
  education: {
    title: "Education",
    degree: "Engineering degree in Data Science",
    institution: "Université Badji Mokhtar, Annaba",
    period: "2022 – 2027 (expected)",
  },
};
