// frontend/lib/data/tools.js

// Static tools data
const staticTools = [
  { id: '1', name: 'Next Js', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775633/NextJS_wiyiim.webp" },
  { id: '2', name: 'Tailwind CSS', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775641/TailwindCss_fuhohd.webp" },
  { id: '3', name: 'JavaScript', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775633/JS_tc7nzs.webp" },
  { id: '4', name: 'Keras', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770781648/keras_ucfok7.jpg" },
  { id: '5', name: 'FastAPI', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770781648/fastapi_cygkdm.jpg" },
  { id: '6', name: 'Python', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775641/Python_jgcbfs.webp" },
  { id: '7', name: 'Scikit Learn', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777974/scikitlearn_zmosir.webp" },
  { id: '8', name: 'Seaborn', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777974/seaborn_wfou95.webp" },
  { id: '9', name: 'Pandas', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777962/pandas_thihbx.webp" },
  { id: '10', name: 'NumPy', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777954/numpy_uyiqeg.webp" },
  { id: '11', name: 'TensorFlow', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777975/tensorflow_abumz8.webp" },
  { id: '12', name: 'Tableau', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777975/tableau_xdpodv.webp" },
  { id: '13', name: 'RStudio', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777964/rstudio_sxzfhr.webp" },
  { id: '14', name: 'Excel', iconUrl: "https://res.cloudinary.com/dzpj6c5pw/image/upload/f_auto,q_auto/v1760832968/Excel_i0rnfp.webp" },
  { id: '15', name: 'Matlab', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770776232/Matlab_uwij7f.webp" },
  { id: '16', name: 'NodeJS', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770833423/NodeJS_kbna1q.webp" },
  { id: '17', name: 'MongoDB', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775566/MongoDB_pdk2ym.webp" },
  { id: '18', name: 'MySQL', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775560/MySQL_wattba.webp" },
  { id: '19', name: 'Xampp', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775559/Xampp_cwgnvn.webp" },
  { id: '20', name: 'Oracle', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775557/Oracle_lgw0ea.webp" },
  { id: '21', name: 'Supabase', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777975/supabase_w8pu2c.webp" },
  { id: '22', name: 'Firebase', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777953/firebase_vtuqyi.webp" },
  { id: '23', name: 'Kaggle', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777953/kaggle_at8hkn.webp" },
  { id: '24', name: 'Docker', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770775558/Docker_hiv2zr.webp" },
  { id: '25', name: 'Eclipse', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770833444/Eclipse_ajehtj.webp" },
  { id: '26', name: 'Vercel', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770783397/vercel_lnnwoy.jpg" },
  { id: '27', name: 'Colab', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770777952/colab_rhyoih.webp" },
  { id: '28', name: 'Git', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1776911058/gitt_eoxwdf.webp" },
  { id: '29', name: 'GitHub', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1776911057/githubbb_iupndj.webp" },
  { id: '30', name: 'GitLab', iconUrl: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1770778087/gitlab_vvzxyp.jpg" },
  { id: '31', name: 'PostgreSQL', iconUrl: "/images/tool.webp" },
  { id: '32', name: 'LightGBM', iconUrl: "/images/tool.webp" },
  { id: '33', name: 'XGBoost', iconUrl: "/images/tool.webp" },
  { id: '34', name: 'Bubble', iconUrl: "/images/tool.webp" },

];

// Main function - get all tools with full data
export async function getTools() {
  try {
    // Return all tools in normalized format
    return staticTools.map(tool => ({
      id: tool.id,
      name: tool.name,
      iconUrl: tool.iconUrl
    }));
  } catch (error) {
    console.error('Error in getTools:', error);
    return [];
  }
}

// Convert tools array to map for quick lookups (used in projects)
export function createToolsMap(tools) {
  try {
    return tools.reduce((map, tool) => {
      map[tool.id] = {
        toolName: tool.name,
        toolImageUrl: tool.iconUrl
      };
      return map;
    }, {});
  } catch (error) {
    console.error('Error in createToolsMap:', error);
    return {};
  }
}

// Get tools images only (for specific use cases)
export async function getToolsImagesOnly() {
  try {
    // Return just the icon URLs if that's what you need
    return staticTools.map(tool => ({
      id: tool.id,
      iconUrl: tool.iconUrl
    }));
  } catch (error) {
    console.error('Error in getToolsImagesOnly:', error);
    return [];
  }
}

// Optional: Export the complete tools data if needed elsewhere
export const toolsData = staticTools;

// Helper function to get a tool by ID
export function getToolById(id) {
  return staticTools.find(tool => tool.id === id);
}