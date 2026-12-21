// frontend/lib/imageLoader.js
// Enhanced with circuit breaker and better error handling
// Preserves all existing Cloudinary optimization logic

import imageCache from '@/frontend/lib/imageCache';

class CachedImageLoader {
  constructor() {
    this.loadingImages = new Map();

    // Circuit breaker configuration
    this.failureCount = new Map();
    this.circuitBreakerThreshold = 3; // Open circuit after 3 failures
    this.circuitBreakerTimeout = 30000; // 30s before retry
  }

  // Main function to load image with cache support
  async loadImage(imageUrl, options = {}) {
    const {
      fallbackUrl = '/images/user.webp',
      forceRefresh = false,
      maxWidth = 800
    } = options;

    if (!imageUrl) {
      return fallbackUrl;
    }

    // Check circuit breaker
    if (this.isCircuitOpen(imageUrl)) {
      console.warn(`⚡ Circuit breaker open for ${imageUrl}, using fallback`);
      return fallbackUrl;
    }

    // Check cache first (unless forcing refresh)
    if (!forceRefresh) {
      // Try async cache first for IndexedDB
      const asyncCached = await imageCache.getCachedImageAsync(imageUrl);
      if (asyncCached) {
        this.recordSuccess(imageUrl);
        return asyncCached;
      }

      // Fallback to sync cache (for memory cache)
      const cached = imageCache.getCachedImage(imageUrl);
      if (cached) {
        this.recordSuccess(imageUrl);
        return cached;
      }
    }

    // If already loading this image, return existing promise
    if (this.loadingImages.has(imageUrl)) {
      return this.loadingImages.get(imageUrl);
    }

    // Start loading the image
    const loadPromise = this.fetchAndCacheImage(imageUrl, fallbackUrl, maxWidth);
    this.loadingImages.set(imageUrl, loadPromise);

    try {
      const result = await loadPromise;
      this.recordSuccess(imageUrl);
      return result;
    } catch (error) {
      this.recordFailure(imageUrl);
      console.error(`❌ Failed to load image ${imageUrl}:`, error);

      // Try to use cached version even if network failed
      const cached = await imageCache.getCachedImageAsync(imageUrl);
      if (cached) {
        console.log('✅ Using stale cache for failed image');
        return cached;
      }

      return fallbackUrl;
    } finally {
      this.loadingImages.delete(imageUrl);
    }
  }

  // Circuit breaker pattern
  isCircuitOpen(url) {
    const failures = this.failureCount.get(url);
    if (!failures) return false;

    const { count, lastFailureTime } = failures;

    // Circuit is open if we've exceeded threshold
    if (count >= this.circuitBreakerThreshold) {
      // Check if timeout has passed
      if (Date.now() - lastFailureTime > this.circuitBreakerTimeout) {
        // Reset circuit
        this.failureCount.delete(url);
        return false;
      }
      return true;
    }

    return false;
  }

  recordFailure(url) {
    const existing = this.failureCount.get(url) || { count: 0, lastFailureTime: 0 };
    this.failureCount.set(url, {
      count: existing.count + 1,
      lastFailureTime: Date.now()
    });
  }

  recordSuccess(url) {
    // Reset failure count on success
    this.failureCount.delete(url);
  }

  // Detect if URL is from Cloudinary
  isCloudinaryUrl(url) {
    return url.includes('cloudinary.com') || url.includes('res.cloudinary');
  }

  // Optimize Cloudinary URL with transformations
  optimizeCloudinaryUrl(url, maxWidth) {
    if (!this.isCloudinaryUrl(url)) {
      return url;
    }

    try {
      // If URL already has transformations (f_auto, q_auto), don't modify it
      if (url.includes('f_auto') && url.includes('q_auto')) {
        return url;
      }

      // Parse Cloudinary URL
      const uploadIndex = url.indexOf('/upload/');
      if (uploadIndex === -1) return url;

      const baseUrl = url.substring(0, uploadIndex + 8);
      const imagePath = url.substring(uploadIndex + 8);

      // Add Cloudinary transformations for optimization
      const transformations = [
        'f_auto',           // Auto format (WebP, AVIF when supported)
        'q_auto:good',      // Auto quality
        `w_${maxWidth}`,    // Max width
        'c_limit'           // Don't upscale
      ].join(',');

      return `${baseUrl}${transformations}/${imagePath}`;
    } catch (error) {
      console.warn('Failed to optimize Cloudinary URL:', error);
      return url;
    }
  }

  // Fetch image and cache it
  async fetchAndCacheImage(imageUrl, fallbackUrl, maxWidth) {
    try {
      // Optimize Cloudinary URLs before fetching
      const optimizedUrl = this.optimizeCloudinaryUrl(imageUrl, maxWidth);

      const response = await fetch(optimizedUrl, {
        cache: 'force-cache', // Use browser cache when possible
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      // Convert to blob
      const blob = await response.blob();

      // Skip caching for very large images (> 5MB)
      if (blob.size > 5 * 1024 * 1024) {
        console.warn(`⚠️ Image too large to cache (${(blob.size / 1024 / 1024).toFixed(2)}MB): ${imageUrl}`);
        // Convert to base64 for display but don't cache
        const base64Data = await this.blobToBase64(blob);
        return base64Data;
      }

      // For Cloudinary images with transformations, skip our optimization
      // since Cloudinary already optimized them
      const finalBlob = this.isCloudinaryUrl(imageUrl) && optimizedUrl !== imageUrl
        ? blob
        : await this.optimizeImage(blob, maxWidth);

      // Convert blob to base64 for caching
      const base64Data = await this.blobToBase64(finalBlob);

      // Cache the image (use original URL as key)
      await imageCache.cacheImage(imageUrl, base64Data);

      return base64Data;

    } catch (error) {
      console.error('❌ Failed to load image:', error.message);

      // Try to use cached version even if network failed
      const cached = await imageCache.getCachedImageAsync(imageUrl);
      if (cached) {
        console.log('✅ Using stale cache for failed image');
        return cached;
      }

      throw error; // Re-throw to trigger fallback
    }
  }

  // Optimize image size (only for non-Cloudinary or non-optimized images)
  async optimizeImage(blob, maxWidth) {
    // Skip optimization for small images
    if (blob.size < 100 * 1024) { // Less than 100KB
      return blob;
    }

    try {
      // Create an image element
      const img = new Image();

      // Create a promise to handle image loading
      return new Promise((resolve, reject) => {
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          // Calculate new dimensions
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;

          // Draw and compress
          ctx.drawImage(img, 0, 0, width, height);

          // Convert to compressed JPEG
          canvas.toBlob(
            (compressedBlob) => {
              if (compressedBlob) {
                resolve(compressedBlob);
              } else {
                resolve(blob); // Fallback to original
              }
            },
            'image/jpeg',
            0.8 // 80% quality
          );
        };

        img.onerror = () => resolve(blob); // Fallback to original

        // Load the image
        img.src = URL.createObjectURL(blob);
      });

    } catch (error) {
      console.error('Optimization failed:', error);
      return blob; // Return original if optimization fails
    }
  }

  // Convert blob to base64
  blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  // Preload multiple images
  async preloadImages(urls, options = {}) {
    const promises = urls.map(url => this.loadImage(url, options));
    const results = await Promise.allSettled(promises);

    const successful = results.filter(r => r.status === 'fulfilled').length;
    const failed = results.filter(r => r.status === 'rejected').length;

    console.log(`📦 Preloaded: ${successful} successful, ${failed} failed`);

    return results;
  }

  // Preload critical images (profile, first project images, visible tools)
  async preloadCriticalImages(data) {
    const criticalUrls = [];

    // Add profile image
    if (data.personal?.pictureUrl) {
      criticalUrls.push(data.personal.pictureUrl);
    }

    // Add first 6 tool icons (usually visible on first render)
    if (data.tools && Array.isArray(data.tools)) {
      data.tools.slice(0, 6).forEach(tool => {
        if (tool.iconUrl) {
          criticalUrls.push(tool.iconUrl);
        }
      });
    }

    // Add first project's first image
    if (data.projects && Array.isArray(data.projects) && data.projects[0]?.projImageUrls?.[0]?.url) {
      criticalUrls.push(data.projects[0].projImageUrls[0].url);
    }

    return this.preloadImages(criticalUrls, { maxWidth: 400 });
  }

  // Clear all cached images
  async clearCache() {
    await imageCache.clearCache();
  }

  // Get cache statistics
  async getCacheStats() {
    return await imageCache.getCacheInfo();
  }

  // Get loader statistics (including circuit breaker status)
  getLoaderStats() {
    return {
      inFlightRequests: this.loadingImages.size,
      failedUrls: Array.from(this.failureCount.entries()).map(([url, data]) => ({
        url,
        failures: data.count,
        circuitOpen: this.isCircuitOpen(url),
        lastFailure: new Date(data.lastFailureTime).toISOString()
      }))
    };
  }

  // Clear in-flight requests (useful on unmount)
  clearInFlightRequests() {
    this.loadingImages.clear();
  }
}

// Create a singleton instance
const cachedImageLoader = new CachedImageLoader();

// Expose for debugging
if (typeof window !== 'undefined') {
  window.getImageLoaderStats = () => {
    const stats = cachedImageLoader.getLoaderStats();
    console.table(stats.failedUrls);
    console.log('In-flight requests:', stats.inFlightRequests);
    return stats;
  };

  window.clearImageLoaderCache = async () => {
    await cachedImageLoader.clearCache();
  };
}

export default cachedImageLoader;