// frontend/lib/hooks/useCachedImages.js
'use client'
import { useState, useEffect } from 'react';
import cachedImageLoader from '@/frontend/lib/imageLoader';
export default function useCachedImages(items = [], imageKey = 'iconUrl', options = {}) {
  const {
    fallbackUrl = '/images/tool.webp',
    forceRefresh = false,
    maxWidth = 800
  } = options;

  const [cachedItems, setCachedItems] = useState(items);
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    let isMounted = true;

    const loadAllImages = async () => {
      if (!items || items.length === 0) {
        if (isMounted) {
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);

      try {
        // Load all images in parallel
        const loadedItems = await Promise.all(
          items.map(async (item) => {
            const imageUrl = item[imageKey];

            if (!imageUrl) {
              return {
                ...item,
                cachedImageUrl: fallbackUrl
              };
            }

            try {
              // Load and cache the image
              const cachedUrl = await cachedImageLoader.loadImage(imageUrl, {
                fallbackUrl,
                forceRefresh,
                maxWidth
              });

              return {
                ...item,
                cachedImageUrl: cachedUrl
              };
            } catch (error) {
              console.error(`Failed to load image for ${item.name || item.title}:`, error);

              // Store error for this specific item
              if (isMounted) {
                setErrors(prev => ({
                  ...prev,
                  [item.id || imageUrl]: error.message
                }));
              }

              return {
                ...item,
                cachedImageUrl: fallbackUrl
              };
            }
          })
        );

        if (isMounted) {
          setCachedItems(loadedItems);
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error loading images:', error);
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadAllImages();

    return () => {
      isMounted = false;
    };
  }, [items, imageKey, fallbackUrl, forceRefresh, maxWidth]);

  return {
    items: cachedItems,
    isLoading,
    errors
  };
}