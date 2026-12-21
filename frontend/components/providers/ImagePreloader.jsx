// frontend/components/providers/ImagePreloader.jsx
'use client'
import { useEffect } from 'react';
import useAboutData from '@/frontend/lib/hooks/useAboutData';
import useImagePreloader from '@/frontend/lib/hooks/useImagePreloader';

export default function ImagePreloader() {
  const { personal, tools, projects, isLoading } = useAboutData();

  // Preload critical images in the background
  const {
    isPreloading,
    preloadComplete,
    preloadStats
  } = useImagePreloader(
    { personal, tools, projects },
    {
      enabled: !isLoading, // Only start preloading after data is fetched
      preloadAll: false    // Only preload critical images (recommended)
    }
  );

  // Optional: Log preload results for debugging
  useEffect(() => {
    if (preloadComplete && preloadStats) {

      if (preloadStats.failed > 0) {
        console.warn(`⚠️ ${preloadStats.failed} images failed to preload`);
      }
    }
  }, [preloadComplete, preloadStats]);

  if (isPreloading) {
    return (
      <div className="fixed top-4 right-4 z-50 pointer-events-none">
        <div className="bg-gray-800/90 text-emerald-400 px-3 py-2 rounded-lg flex items-center gap-2 shadow-lg backdrop-blur-sm">
          <div className="w-3 h-3 border-2 border-emerald-500/50 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-medium">Caching images...</span>
        </div>
      </div>
    );
  }

  // This component doesn't render anything visible (or just the loading indicator)
  return null;
}