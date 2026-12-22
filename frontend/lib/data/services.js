// frontend/lib/data/services.js

// Static services data
const staticServices = [
  { name: "Deep Learning & Computer Vision (TensorFlow, CNNs, MediaPipe)" },
  { name: "LLMs & AI Reporting Systems (Groq, Python, Automated Insights)" },
  { name: "Data Pipelines & Systems Engineering (FastAPI, PostgreSQL, OR-Tools)" },
  { name: "End-to-End AI & Real-Time Web Apps (Next.js, Supabase, Tailwind CSS)" },
];

export async function getAboutServicesData() {
  try {
    return staticServices;
  } catch (error) {
    console.error('Error in getAboutServicesData:', error);
  }
};
