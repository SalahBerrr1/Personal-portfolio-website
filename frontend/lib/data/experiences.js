// frontend/lib/data/experiences.js

// Static experiences data
const staticExperiences = [
  { _id: '1', name: 'State engineering degree in Data Science', place: 'Badji Mokhtar University Annaba', type: 'education', startDate: '2022-09-01', endDate: '2027-06-30', desc: 'Engineering in data science', keys: ['I am currently pursuing a degree in Data Science.', 'Upon completion of my studies'] },
  { _id: '2', name: 'Freelance Web Developer', place: 'Self-Employed', startDate: '2025-09-01', type: 'work', desc: "Recently started freelancing on online platforms.", keys: ['Recently started freelancing on online platforms.', 'Motivated to gain hands-on experience and expand professional expertise.'] },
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
