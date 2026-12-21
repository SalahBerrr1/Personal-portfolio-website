// frontend/lib/data/services.js

//static services data
const staticServices = [
  { name: "Real-time applications (Supabase WebSockets)" },
  { name: "Mobile-responsive interfaces (Tailwind CSS)" },
  { name: "Customer-facing platforms (ordering systems, booking, QR integrations)" },
  { name: "Full deployment (Vercel, Gitlab CI/CD)" },
];

export async function getAboutServicesData() {
  try {
    return staticServices;
  } catch (error) {
    console.error('Error in getAboutServicesData:', error);
  }
};
