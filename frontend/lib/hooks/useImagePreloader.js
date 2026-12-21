// frontend/lib/hooks/useImagePreloader.js
'use client'
import { useEffect, useState } from 'react';
import cachedImageLoader from '../imageLoader';

export default function useImagePreloader(data, options = {}) {
  const {
    enabled = true,
    preloadAll = false // If true, preload all images; if false, only critical ones
  } = options;

  const [isPreloading, setIsPreloading] = useState(false);
  const [preloadComplete, setPreloadComplete] = useState(false);
  const [preloadStats, setPreloadStats] = useState(null);

  useEffect(() => {
    if (!enabled || !data) return;

    const preloadImages = async () => {
      setIsPreloading(true);

      try {
        let results;

        if (preloadAll) {
          // Preload ALL images (use carefully - may be slow)
          const allUrls = [];

          if (data.personal?.pictureUrl) allUrls.push(data.personal.pictureUrl);
          if (data.tools) {
            data.tools.forEach(tool => {
              if (tool.iconUrl) allUrls.push(tool.iconUrl);
            });
          }
          if (data.projects) {
            data.projects.forEach(project => {
              if (project.projImageUrls) {
                project.projImageUrls.forEach(img => {
                  if (img.url) allUrls.push(img.url);
                });
              }
            });
          }

          results = await cachedImageLoader.preloadImages(allUrls, { maxWidth: 800 });
        } else {
          // Preload only critical images (recommended)
          results = await cachedImageLoader.preloadCriticalImages(data);
        }

        // Calculate stats
        const successful = results.filter(r => r.status === 'fulfilled').length;
        const failed = results.filter(r => r.status === 'rejected').length;

        setPreloadStats({
          total: results.length,
          successful,
          failed
        });

        setPreloadComplete(true);
      } catch (error) {
        console.error('Preload error:', error);
        setPreloadComplete(true); // Still mark as complete to not block UI
      } finally {
        setIsPreloading(false);
      }
    };

    preloadImages();
  }, [data, enabled, preloadAll]);

  return {
    isPreloading,
    preloadComplete,
    preloadStats
  };
}