// frontend/lib/data/experiences.js

// Static experiences data
const staticExperiences = [
  {
    _id: '1',
    name: 'Founder & AI Engineer — Dash',
    place: 'Dash (AI Client Reporting SaaS)',
    type: 'work',
    startDate: '2026-06-01',
    desc: 'Founded and built Dash solo — an AI reporting SaaS for marketing agencies that turns raw CSV data into charts, LLM-written insights, anomaly detection, and branded PDF reports.',
    keys: [
      'Designed, built, and deployed end-to-end solo using Next.js, Supabase, and Groq.',
      'Automated chart generation, anomaly detection, and executive PDF reporting for marketing agencies.',
    ],
  },
  {
    _id: '2',
    name: 'Freelance AI & Full-Stack Engineer',
    place: 'Self-Employed',
    type: 'work',
    startDate: '2025-09-01',
    desc: 'Delivering end-to-end AI products and real-time production web applications for clients, from model training to deployed apps.',
    keys: [
      'Built and delivered a multi-platform QR restaurant ordering system to a real restaurant client.',
      'Developed real-time AI and full-stack platforms using Python, TensorFlow, Next.js, and Supabase.',
    ],
  },
  {
    _id: '3',
    name: 'State Engineering Degree in Data Science',
    place: 'Badji Mokhtar University, Annaba',
    type: 'education',
    startDate: '2022-09-01',
    endDate: '2027-06-30',
    desc: 'State Engineering program focused on Deep Learning, Data Pipelines, Systems Engineering, and Research & Innovation.',
    keys: [
      'Judged Best Pitch out of 21 teams at BitHack 2.0 with PUI Pédagogie (AI-solved timetables & QR attendance).',
      'Placed 4th at a pan-African hackathon (5 countries) with HelFi, a 48-hour wildfire emergency-response platform.',
    ],
  },
];

export async function getAllExperiences() {
  try {
    return staticExperiences;
  }
  catch (error) {
    console.error('Error in getAllExperiences:', error);
    return [];
  }
}
