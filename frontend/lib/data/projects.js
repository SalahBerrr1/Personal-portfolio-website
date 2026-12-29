// frontend/lib/data/projects.js
import { projects } from "@/data/projects";

// Helper function to parse JSON fields (simplified for static data)
const parseJsonField = (field, fieldName) => {
  try {
    if (Array.isArray(field)) {
      return field;
    }

    if (typeof field === 'string') {
      const parsed = JSON.parse(field);
      return Array.isArray(parsed) ? parsed : [parsed];
    }

    return field ? [field] : [];
  } catch (error) {
    console.error(`Error parsing ${fieldName}:`, error);
    return [];
  }
};

// Helper to parse images (special case because we need priority numbers)
const parseImages = (imagesField) => {
  if (Array.isArray(imagesField)) {
    return imagesField;
  }

  const imagesArray = parseJsonField(imagesField, 'images');

  return imagesArray.map((img, index) => {
    if (typeof img === 'string') {
      return { priority: index + 1, url: img };
    }
    if (img && typeof img === 'object' && !img.priority) {
      return { ...img, priority: index + 1 };
    }
    return img;
  });
};

// Transform project data from profile.js to expected format
const transformProject = (project) => {
  try {
    const imagesList = parseImages(project.projImageUrls || []);
    const coverUrl = imagesList.length > 0 ? imagesList[0].url : null;

    return {
      id: project._id || project.id,
      featured: Boolean(project.featured),
      projTitle: project.projTitle || project.projectName,
      projTagLine: project.projTagLine || project.projTagline,
      projCategory: parseJsonField(project.projCategory, 'categories'),
      projContext: project.projContext || '',
      projTechStack: parseJsonField(project.projTechStack, 'tools'),
      projPeriod: project.projPeriod || '',
      projDescription: project.projDescription || project.projectDesc,
      projLinkedInLink: project.projLinkedInLink || '',
      projLiveDemoLink: project.projLiveDemoLink || project.demoLink || '',
      projSourceCodeLink: project.projSourceCodeLink || project.githubLink || '',
      projImageUrls: imagesList,
      projCoverUrl: coverUrl,
      order: project.order || 0
    };
  } catch (error) {
    console.error('Error transforming project:', error, project);
    return null;
  }
};

export async function getAllProjects() {
  try {
    const rawProjects = projects || [];
    const transformedProjects = rawProjects
      .map(transformProject)
      .filter(project => project !== null);

    return transformedProjects.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    console.error('Error in getAllProjects:', error);
    return [];
  }
}

export async function getProjectsCount() {
  try {
    return (projects || []).length;
  } catch (error) {
    console.error('Error in getProjectsCount:', error);
    return 0;
  }
}

export async function getProjectById(id) {
  try {
    const project = (projects || []).find(p => (p._id || p.id) === id);
    return project ? transformProject(project) : null;
  } catch (error) {
    console.error('Error in getProjectById:', error);
    return null;
  }
}

export const projectsData = projects || [];
