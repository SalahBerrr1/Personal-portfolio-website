// frontend/lib/data/projects.js

// Static projects data
const staticProjects = [
  {
    _id: '1',
    projTitle: 'Dash — AI Client Reporting SaaS',
    projTagLine: "AI Client Reporting SaaS - Automate Reports",
    projCategory: ['Artificial Intelligence', 'SaaS'],
    projTechStack: [1, 2, 3, 21, 28, 30, 26],
    projPeriod: '04/06/2026 - 18/06/2026',
    projDescription: 'Designed and built a complete SaaS platform that converts raw CSV data into branded client PDF reports in 30 seconds using AI. The platform automatically generates charts, writes an executive summary using AI, detects data anomalies, and exports a client-ready PDF with the agency logo and branding. Built solo from zero to production in 10 days.',
    projImageUrls: [
      { priority: 1, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782004978/dashFiPost_ptxatu.webp" },
      { priority: 2, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782004978/post1_xuorih.webp" },
      { priority: 3, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782005078/111_zou4uw.webp" },
      { priority: 4, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782005060/333_dvetq6.webp" },
      { priority: 5, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782005060/222_qb48pr.webp" },
      { priority: 6, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782005224/555_soym3o.webp" },
      { priority: 7, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782005225/dash_2_kztdgb.webp" },
      { priority: 8, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782005226/777_aisstp.webp" },
      { priority: 9, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1782005224/444_fnh5ga.webp" },
    ],
    projLinkedInLink: 'https://www.linkedin.com/posts/salah-eddine-berredjem-2a3953361_marketingagency-clientreporting-agencylife-ugcPost-7470490717908422656-5ng_/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFoE5tsBH0XwQKPqWSafro_nYndnPtJy0Ps',
    projLiveDemoLink: 'https://dash-analysis.vercel.app/',
    projSourceCodeLink: '',
    order: 1
  },
  {
    _id: '2',
    projTitle: 'Staff Dashboard — Management System, Analytics & Real-Time Orders',
    projTagLine: "Real-time Analytics, Menu & Orders Management.",
    projCategory: ['Real-Time'],
    projTechStack: [1, 2, 3, 21, 28, 30, 26],
    projPeriod: 'April/2026 - May/2026',
    projDescription: 'Built a real-time staff dashboard for Oscar restaurant. The system includes a Kitchen Display System (KDS) where chefs see incoming orders with item sizes and ingredient customizations, a Ready page for waiters to serve food and counter items, a Tables page to track table status and process payments, and a Deliveries page for managing delivery orders. Staff can manage the full menu, ingredients, item variants/sizes, gallery images, and availability. Built with Next.js 15, Supabase Realtime, and Tailwind CSS. Deployed on Vercel.',
    projImageUrls: [
      { priority: 1, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777744996/5_pytwm2.webp" },
      { priority: 2, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777744990/1_tmevsz.webp" },
      { priority: 3, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777744995/3_qugkao.webp" },
      { priority: 4, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777744996/4_a9vtui.webp" },
      { priority: 5, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777744990/2_rxilvn.webp" },
      { priority: 6, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777745259/7_eegdoz.webp" },
      { priority: 7, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777745019/8_s7yvvo.webp" },
      { priority: 8, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777745020/10_pzo63y.webp" },
      { priority: 9, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777745260/9_cunc9z.webp" },
      { priority: 10, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777745261/11_ooljfa.webp" },
      { priority: 11, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777745022/12_usgxto.webp" },
      { priority: 12, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/v1777745018/6_kurnp2.webp" },

    ],
    projLinkedInLink: '',
    projLiveDemoLink: 'https://oscar-staff.vercel.app',
    projSourceCodeLink: '',
    order: 2
  },

  {
    _id: '3',
    projTitle: 'OSCAR Restaurant — Customer-Facing Ordering Website',
    projTagLine: "Restaurant ordering platform. Scan, Customize & Order.",
    projCategory: ['Real-Time'],
    projTechStack: [1, 2, 3, 21, 28, 30, 26],
    projPeriod: 'Mars/2026 - April/2026',
    projDescription: 'Built a modern restaurant ordering web app for a local restaurant named \'Oscar\'. The customer website allows customers to browse the full menu by category, customize their orders (remove ingredients), choose item sizes with live price updates, and place eat-here or delivery orders directly from their table via QR code. The app features real-time order tracking, a receipt page, item likes, and a fully animated cart flow. Built with Next.js 15 App Router, Supabase (PostgreSQL + Realtime), and Tailwind CSS. Deployed on Vercel with sub-second load times and a mobile-first design.',
    projImageUrls: [
      { priority: 1, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742596/oscar_fwrclh.webp" },
      { priority: 2, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742598/oscar2_qf7bd7.webp" },
      { priority: 3, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742597/oscar4_xmv710.webp" },
      { priority: 4, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742601/oscar6_jxvci5.webp" },
      { priority: 5, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742598/oscar7_czy4pn.webp" },
      { priority: 6, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742601/oscar5_ovc08q.webp" },
      { priority: 7, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742600/oscar8_ot6mlh.webp" },
      { priority: 8, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742600/Ttab_pkecyh.webp" },
      { priority: 9, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777742601/steps_mdccjr.webp" },
    ],
    projLinkedInLink: '',
    projLiveDemoLink: 'https://oscar-restaurant.vercel.app',
    projSourceCodeLink: '',
    order: 3
  },
  {
    _id: '4',
    projTitle: 'BURGY— Restaurant Platform — Complete Solution for Restaurants',
    projTagLine: "Restaurant ordering platform - 2 Live Web Apps, Real-Time, Multi-Role",
    projCategory: ['Real-Time'],
    projTechStack: [1, 2, 3, 21, 28, 30, 26],
    projPeriod: 'Feb/2026 - April/2026',
    projDescription: 'Built a complete restaurant platform: two live websites sharing one Supabase backend, fully real-time. Customers scan a QR code at their table, browse the menu, customize orders, and track their status live. Staff manage everything through a role-based dashboard — chef sees kitchen orders with alerts, waiter sees ready-to-serve, cashier handles payments, admin controls the full system including menu, employees, analytics, and settings that update both websites instantly. Both sites are live on Vercel. Demo credentials available. \n Login credentials: -admin@burgy.com / burgy26 ',
    projImageUrls: [
      { priority: 1, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777746978/menuQrCode_x49hpo.webp" },
      { priority: 2, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777746971/Artboard_1_g0hjp9.webp" },
      { priority: 3, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777746973/CartReceipt_cna0v4.webp" },
      { priority: 4, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777747386/menu_lcumgj.webp" },
      { priority: 5, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777746975/dashboard_dslxlj.webp" },
      { priority: 6, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777746970/analytics_xjyy95.webp" },
      { priority: 7, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777746977/kitchen_bkn29c.webp" },
      { priority: 8, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777746980/settings_rue4bp.webp" },
    ],
    projLinkedInLink: 'https://www.linkedin.com/posts/salah-eddine-berredjem-2a3953361_i-spent-7-weeks-building-something-im-really-ugcPost-7447899253362081792-yeWp?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFoE5tsBH0XwQKPqWSafro_nYndnPtJy0Ps',
    projLiveDemoLink: 'https://burgy-staff.vercel.app',
    projSourceCodeLink: '',
    order: 4
  },
  {
    _id: '5',
    projTitle: 'AI Emotion Detection Web Application',
    projTagLine: "Real-Time Face Analysis, 7 emotions",
    projCategory: ['Real-Time', 'Artificial Intelligence'],
    projTechStack: [11, 4, 6, 23, 7, 1, 2, 3, 28, 30, 26],
    projPeriod: '24/04/2026 - 28/04/2026',
    projDescription: 'Built AI-powered emotion detection web app analyzing facial expressions in real-time. Trained custom neural network on 35K+ images using transfer learning (EfficientNetB2), then converted to TensorFlow.js for browser deployment. Integrated MediaPipe for 478 facial landmark detection. Features: upload images or live webcam analysis, 7 emotion classification (anger, disgust, fear, joy, neutral, sadness, surprise), real-time processing at 5 FPS. 100% client-side processing ensures complete privacy.',
    projImageUrls: [
      { priority: 1, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745742/ndhk2_lkmtj4.webp" },
      { priority: 2, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745741/mchnf2_s6y5af.webp" },
      { priority: 3, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745743/Screenshot_1072_zor4lq.webp" },
      { priority: 4, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745745/Screenshot_1114_h4bsuu.webp" },
      { priority: 5, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745740/livee_jnpnht.webp" },
      { priority: 6, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745739/livee2_ikn3ak.webp" },
      { priority: 7, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745746/Screenshot_1115_jkxwpk.webp" },
      { priority: 8, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745747/Screenshot_1116_caoyh7.webp" },
      { priority: 9, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745740/loading_sjwrdb.webp" },
      { priority: 10, url: "https://res.cloudinary.com/dt0lqljrx/image/upload/f_auto,q_auto/v1777745742/mchnf_kj5uaf.webp" },
    ],
    projLinkedInLink: 'https://www.linkedin.com/posts/salah-eddine-berredjem-2a3953361_machinelearning-webdevelopment-ai-ugcPost-7456056442459000832-akH6?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFoE5tsBH0XwQKPqWSafro_nYndnPtJy0Ps',
    projLiveDemoLink: 'https://emotions-detector.vercel.app',
    projSourceCodeLink: 'https://gitlab.com/SalahBerr/emotions_detector',
    order: 5
  },
  {
    _id: '6',
    projTitle: 'PUI Pédagogie — AI University Platform (BitHack 2.0)',
    projTagLine: "AI-Solved Timetables, QR Attendance & Course Resources — Best Pitch (1st / 21 Teams)",
    projCategory: ['Artificial Intelligence', 'Hackathon'],
    projTechStack: [1, 5, 6, 2, 28],
    projPeriod: 'BitHack 2.0 (48h Hackathon)',
    projDescription: 'A university platform featuring AI-solved automated timetables powered by OR-Tools, QR-code attendance tracking, and centralized course resources. Built in 48 hours with a team of 4 using Next.js, PostgreSQL, FastAPI, and OR-Tools. Judged the best pitch out of 21 competing teams.',
    projImageUrls: [
      { priority: 1, url: "/images/bithack/IMG_7894.webp" },
      { priority: 2, url: "/images/bithack/IMG_0529.webp" },
      { priority: 3, url: "/images/bithack/IMG_6056.webp" },
    ],
    projLinkedInLink: '',
    projLiveDemoLink: '',
    projSourceCodeLink: '',
    order: 6
  },
  {
    _id: '7',
    projTitle: 'HelFi — Wildfire Emergency-Response Platform',
    projTagLine: "48h Wildfire Emergency Platform — 4th Place Pan-African Hackathon (5 Countries)",
    projCategory: ['Artificial Intelligence', 'Hackathon'],
    projTechStack: [1, 6, 5, 21, 2],
    projPeriod: 'Pan-African Hackathon (48h)',
    projDescription: 'A wildfire emergency-response platform built in 48 hours to coordinate rapid detection, reporting, and response workflows. Placed 4th overall at a pan-African hackathon featuring teams from 5 countries.',
    projImageUrls: [
      { priority: 1, url: "/images/project.webp" },
    ],
    projLinkedInLink: '',
    projLiveDemoLink: '',
    projSourceCodeLink: '',
    order: 7
  },

];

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
  // If it's already an array, return it
  if (Array.isArray(imagesField)) {
    return imagesField;
  }

  // Use our general parser first
  const imagesArray = parseJsonField(imagesField, 'images');

  // Add priority numbers if they're missing
  return imagesArray.map((img, index) => {
    if (typeof img === 'string') {
      return { priority: index + 1, url: img };
    }
    // If it's an object but doesn't have priority, add it
    if (img && typeof img === 'object' && !img.priority) {
      return { ...img, priority: index + 1 };
    }
    return img;
  });
};

// Transform project data from your format to expected format
const transformProject = (project) => {
  try {
    // Get cover image (first image or specific one)
    const imagesList = parseImages(project.projImageUrls || []);
    const coverUrl = imagesList.length > 0 ? imagesList[0].url : null;

    const transformed = {
      id: project._id || project.id,
      projTitle: project.projTitle || project.projectName,
      projTagLine: project.projTagLine || project.projTagline,
      projCategory: parseJsonField(project.projCategory, 'categories'),
      projTechStack: parseJsonField(project.projTechStack, 'tools'),
      projPeriod: project.projPeriod,
      projDescription: project.projDescription || project.projectDesc,
      projLinkedInLink: project.projLinkedInLink || '#',
      projLiveDemoLink: project.projLiveDemoLink || project.demoLink || '#',
      projSourceCodeLink: project.projSourceCodeLink || project.githubLink || '#',
      projImageUrls: imagesList,
      projCoverUrl: coverUrl,
      order: project.order || 0
    };

    return transformed;
  } catch (error) {
    console.error('Error transforming project:', error, project);
    return null;
  }
};

export async function getAllProjects() {
  try {
    // Transform all static projects
    const transformedProjects = staticProjects
      .map(transformProject)
      .filter(project => project !== null);

    // Sort by order if specified
    return transformedProjects.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    console.error('Error in getAllProjects:', error);
    return [];
  }
}

export async function getProjectsCount() {
  try {
    return staticProjects.length;
  } catch (error) {
    console.error('Error in getProjectsCount:', error);
    return 0;
  }
}

// Helper function to get a project by ID
export async function getProjectById(id) {
  try {
    const project = staticProjects.find(p => (p._id || p.id) === id);
    return project ? transformProject(project) : null;
  } catch (error) {
    console.error('Error in getProjectById:', error);
    return null;
  }
}

// Optional: Export the raw static projects data
export const projectsData = staticProjects;