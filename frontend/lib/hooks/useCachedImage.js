//frontend/lib/hooks/useCacheImage.js

'use client'
import { useState, useEffect } from 'react';
import cachedImageLoader from '@/frontend/lib/imageLoader';

export default function useCachedImage(imageUrl, options = {}) {
  const [imageSrc, setImageSrc] = useState(options.fallbackUrl || '/images/user.webp');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadImage = async () => {
      if (!imageUrl) {
        if (isMounted) {
          setImageSrc(options.fallbackUrl || '/images/user.webp');
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const src = await cachedImageLoader.loadImage(imageUrl, options);
        
        if (isMounted) {
          setImageSrc(src);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setImageSrc(options.fallbackUrl || '/images/user.webp');
          setIsLoading(false);
        }
      }
    };

    loadImage();

    return () => {
      isMounted = false;
    };
  }, [imageUrl, options.fallbackUrl, options.forceRefresh]);

  return { imageSrc, isLoading, error };
}