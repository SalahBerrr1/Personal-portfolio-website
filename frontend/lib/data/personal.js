// frontend/lib/data/personal.js

// Static personal data
const personalData = {
  firstName: "Salah Eddine",
  lastName: "BERREDJEM",
  job: "AI & Data science Engineer",
  tagline: "I build AI products end to end, from the model to a deployed app people actually use.",
  email: "berredjem.salah.eddine@gmail.com",
  location: "Annaba, Algeria",
  whatsapp: "+213 777 55 73 95",
  linkedin: "https://www.linkedin.com/in/salah-eddine-berredjem-2a3953361?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  github: "",
  gitlab: "https://gitlab.com/SalahBerr",
  behance: "",
  pictureUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1770596261/IMG_490dd_dbg6la.jpg",
  available: true,
  expYears: 2,
  description: "I build AI products end to end, from the model to a deployed app people actually use. Founder of Dash, an AI reporting SaaS for marketing agencies. Focused on Deep Learning, Computer Vision, LLMs, Data Pipelines, and Systems Engineering — shipping production-ready AI and web applications with Python, TensorFlow, FastAPI, Next.js, and Supabase. Open to AI & Data Science Engineering roles, remote or relocation.",
};

export async function getHelloPersonalData() {
  try {
    return {
      firstName: personalData.firstName,
      lastName: personalData.lastName,
      job: personalData.job,
      tagline: personalData.tagline,
      available: personalData.available,
      location: personalData.location,
    }
  }
  catch (error) {
    console.error('Error in getHelloPersonalData:', error);
    return null;
  }
};

export async function getHeroPersonalData() {
  try {
    return {
      resumeUrl: personalData.resumeUrl,
      github: personalData.github,
      linkdin: personalData.linkedin,
      behance: personalData.behance,
      gitlab: personalData.gitlab,
      whatsapp: personalData.whatsapp,
      email: personalData.email,
    };
  } catch (error) {
    console.error('Error in getHeroPersonalData:', error);
    return null;
  }
}

export async function getAboutPersonalData() {
  try {
    return {
      description: personalData.description,
      expYears: personalData.expYears,
    };
  } catch (error) {
    console.error('Error in getAboutPersonalData:', error);
    return null;
  }
}


export async function getNavbarPersonalData() {
  try {
    return {
      firstName: personalData.firstName,
      lastName: personalData.lastName,
      pictureUrl: personalData.pictureUrl,
      whatsapp: personalData.whatsapp,
      email: personalData.email,
      location: personalData.location,
      linkdin: personalData.linkedin,
      behance: personalData.behance,
      github: personalData.github,
      gitlab: personalData.gitlab,
      available: personalData.available,
    };
  } catch (error) {
    console.error('Error in getNavbarPersonalData:', error);
    return null;
  }
}

// Optional: Export the complete personal data object if needed elsewhere
export const completePersonalData = personalData;