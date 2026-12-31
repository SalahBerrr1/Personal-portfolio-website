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

// Normalize local image paths so "/images/...", "images/...", and "/public/images/..." all work
const normalizeImageUrl = (rawUrl) => {
  if (typeof rawUrl !== 'string') return '';
  let url = rawUrl.trim();
  if (!url) return '';
  if (/^(https?:)?\/\//i.test(url) || url.startsWith('data:')) {
    return url;
  }
  url = url.replace(/^\/?public\//i, '/');
  if (!url.startsWith('/')) {
    url = `/${url}`;
  }
  return url;
};

// Helper to parse images (supports plain string URLs or { priority, url } objects)
const parseImages = (imagesField) => {
  const imagesArray = Array.isArray(imagesField)
    ? imagesField
    : parseJsonField(imagesField, 'images');

  return imagesArray
    .map((img, index) => {
      if (typeof img === 'string') {
        const url = normalizeImageUrl(img);
        return url ? { priority: index + 1, url } : null;
      }
      if (img && typeof img === 'object') {
        const url = normalizeImageUrl(img.url || img.src || '');
        if (!url) return null;
        return {
          ...img,
          priority: img.priority || index + 1,
          url,
        };
      }
      return null;
    })
    .filter(Boolean);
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
