// frontend/lib/imageCache.js
// Enhanced IndexedDB cache - replaces localStorage implementation
// Maintains same API for backward compatibility

class ImageCache {
  constructor() {
    this.memoryCache = new Map();
    this.cachePrefix = 'portfolio_img_';
    this.cacheDuration = 30 * 24 * 60 * 60 * 1000; // 30 days

    // IndexedDB configuration
    this.dbName = 'PortfolioImageCache';
    this.storeName = 'images';
    this.dbVersion = 1;
    this.db = null;
    this.maxCacheSize = 50 * 1024 * 1024; // 50MB limit
    this.maxMemoryCacheSize = 25; // Keep last 25 images in memory

    this.initDB();
  }

  // Initialize IndexedDB
  async initDB() {
    if (typeof window === 'undefined' || !window.indexedDB) {
      console.warn('⚠️ IndexedDB not available, using memory cache only');
      return;
    }

    try {
      return new Promise((resolve, reject) => {
        const request = indexedDB.open(this.dbName, this.dbVersion);

        request.onerror = () => {
          console.error('IndexedDB initialization failed:', request.error);
          reject(request.error);
        };

        request.onsuccess = () => {
          this.db = request.result;
          console.log('✅ IndexedDB initialized successfully');
          this.cleanExpiredCache(); // Clean old items on startup
          resolve(this.db);
        };

        request.onupgradeneeded = (event) => {
          const db = event.target.result;

          if (!db.objectStoreNames.contains(this.storeName)) {
            const objectStore = db.createObjectStore(this.storeName, { keyPath: 'key' });
            objectStore.createIndex('timestamp', 'timestamp', { unique: false });
            objectStore.createIndex('size', 'size', { unique: false });
            console.log('📦 Created IndexedDB object store');
          }
        };
      });
    } catch (error) {
      console.error('IndexedDB setup error:', error);
      return null;
    }
  }

  // Generate a cache key from URL
  getCacheKey(url) {
    return `${this.cachePrefix}${btoa(url).replace(/[/+=]/g, '_')}`;
  }

  // Store image in cache (same API as before)
  async cacheImage(url, imageData) {
    try {
      // Store in memory cache (fast access)
      this.addToMemoryCache(url, {
        data: imageData,
        timestamp: Date.now()
      });

      // Store in IndexedDB (persistent)
      if (!this.db) {
        console.warn('IndexedDB not available, using memory cache only');
        return true; // Still return true as we cached in memory
      }

      const cacheKey = this.getCacheKey(url);
      const size = new Blob([imageData]).size;

      const cacheItem = {
        key: cacheKey,
        url,
        data: imageData,
        timestamp: Date.now(),
        size
      };

      // Check if we need to evict old items
      const currentSize = await this.getCurrentCacheSize();
      if (currentSize + size > this.maxCacheSize) {
        console.warn('💾 Cache full, evicting old items...');
        await this.evictOldItems(size);
      }

      await this.saveToDB(cacheItem);
      return true;

    } catch (error) {
      if (error.name === 'QuotaExceededError') {
        console.warn('⚠️ Quota exceeded, attempting aggressive eviction...');
        try {
          await this.evictOldItems(this.maxCacheSize * 0.3);
          // Retry save
          const cacheKey = this.getCacheKey(url);
          const size = new Blob([imageData]).size;
          const cacheItem = {
            key: cacheKey,
            url,
            data: imageData,
            timestamp: Date.now(),
            size
          };
          await this.saveToDB(cacheItem);
          return true;
        } catch (retryError) {
          console.error('❌ Failed to cache after eviction:', retryError);
          return false;
        }
      }

      console.error('❌ Failed to cache image:', error);
      return false;
    }
  }

  // Get image from cache (same API as before)
  getCachedImage(url) {
    try {
      // Check memory cache first (fastest)
      const memoryCached = this.memoryCache.get(url);
      if (memoryCached && this.isValid(memoryCached)) {
        return memoryCached.data;
      }

      // For IndexedDB, we need async, but this method is sync for backward compatibility
      // Return null and trigger background fetch from IndexedDB
      this.getFromDBAsync(url);
      return null;

    } catch (error) {
      console.error('❌ Error reading from cache:', error);
      return null;
    }
  }

  // Async version for new code
  async getCachedImageAsync(url) {
    try {
      // Check memory cache first
      const memoryCached = this.memoryCache.get(url);
      if (memoryCached && this.isValid(memoryCached)) {
        return memoryCached.data;
      }

      // Check IndexedDB
      if (!this.db) return null;

      const cacheKey = this.getCacheKey(url);
      const cached = await this.getFromDB(cacheKey);

      if (!cached) return null;

      const cacheItem = { data: cached.data, timestamp: cached.timestamp };

      // Check if expired
      if (!this.isValid(cacheItem)) {
        await this.removeFromCache(url);
        return null;
      }

      // Update memory cache
      this.addToMemoryCache(url, cacheItem);
      return cacheItem.data;

    } catch (error) {
      console.error('❌ Error reading from cache:', error);
      return null;
    }
  }

  // Background fetch from IndexedDB
  async getFromDBAsync(url) {
    try {
      const cached = await this.getCachedImageAsync(url);
      if (cached) {
        // Update memory cache for next sync call
        this.memoryCache.set(url, {
          data: cached,
          timestamp: Date.now()
        });
      }
    } catch (error) {
      console.error('Background fetch error:', error);
    }
  }

  // Check if cache item is valid
  isValid(cacheItem) {
    if (!cacheItem || !cacheItem.timestamp) return false;
    return Date.now() - cacheItem.timestamp < this.cacheDuration;
  }

  // Add to memory cache with LRU eviction
  addToMemoryCache(url, item) {
    if (this.memoryCache.size >= this.maxMemoryCacheSize) {
      const firstKey = this.memoryCache.keys().next().value;
      this.memoryCache.delete(firstKey);
    }
    this.memoryCache.set(url, item);
  }

  // Remove from cache
  async removeFromCache(url) {
    this.memoryCache.delete(url);

    if (!this.db) return;

    try {
      const cacheKey = this.getCacheKey(url);
      await this.deleteFromDB(cacheKey);
    } catch (error) {
      console.error('Error removing from cache:', error);
    }
  }

  // Get current total cache size
  async getCurrentCacheSize() {
    if (!this.db) return 0;

    try {
      return new Promise((resolve, reject) => {
        const transaction = this.db.transaction([this.storeName], 'readonly');
        const objectStore = transaction.objectStore(this.storeName);
        const request = objectStore.getAll();

        request.onsuccess = () => {
          const totalSize = request.result.reduce((sum, item) => sum + (item.size || 0), 0);
          resolve(totalSize);
        };

        request.onerror = () => reject(request.error);
      });
    } catch (error) {
      console.error('Error calculating cache size:', error);
      return 0;
    }
  }

  // Evict old items based on timestamp
  async evictOldItems(bytesNeeded) {
    if (!this.db) return;

    try {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const objectStore = transaction.objectStore(this.storeName);
      const index = objectStore.index('timestamp');

      const request = index.openCursor();
      let bytesFreed = 0;
      const keysToDelete = [];

      return new Promise((resolve, reject) => {
        request.onsuccess = (event) => {
          const cursor = event.target.result;

          if (cursor && bytesFreed < bytesNeeded) {
            const item = cursor.value;
            bytesFreed += item.size || 0;
            keysToDelete.push(item.key);
            cursor.continue();
          } else {
            const deletePromises = keysToDelete.map(key => this.deleteFromDB(key));
            Promise.all(deletePromises)
              .then(() => {
                console.log(`🧹 Evicted ${keysToDelete.length} items (${(bytesFreed / 1024 / 1024).toFixed(2)}MB freed)`);
                resolve();
              })
              .catch(reject);
          }
        };

        request.onerror = () => reject(request.error);
      });
    } catch (error) {
      console.error('Eviction error:', error);
    }
  }

  // Clean expired cache items
  async cleanExpiredCache() {
    if (!this.db) return;

    try {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const objectStore = transaction.objectStore(this.storeName);
      const request = objectStore.getAll();

      request.onsuccess = () => {
        const now = Date.now();
        const keysToDelete = [];

        request.result.forEach(item => {
          if (now - item.timestamp > this.cacheDuration) {
            keysToDelete.push(item.key);
          }
        });

        if (keysToDelete.length > 0) {
          const deletePromises = keysToDelete.map(key => this.deleteFromDB(key));
          Promise.all(deletePromises).then(() => {
            console.log(`🧹 Cleaned ${keysToDelete.length} expired items`);
          });
        }
      };
    } catch (error) {
      console.error('Clean expired cache error:', error);
    }
  }

  // Clear all cached images (same API as before)
  async clearCache() {
    this.memoryCache.clear();

    if (!this.db) return;

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const objectStore = transaction.objectStore(this.storeName);
      const request = objectStore.clear();

      request.onsuccess = () => {
        console.log('🧹 Cache cleared successfully');
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
  }

  // Get cache info (same API as before, enhanced with IndexedDB stats)
  async getCacheInfo() {
    const memoryCount = this.memoryCache.size;

    if (!this.db) {
      return {
        memoryCount,
        localStorageCount: 0,
        totalSizeKB: 0,
        indexedDB: false
      };
    }

    try {
      const transaction = this.db.transaction([this.storeName], 'readonly');
      const objectStore = transaction.objectStore(this.storeName);

      return new Promise((resolve, reject) => {
        const request = objectStore.getAll();

        request.onsuccess = () => {
          const items = request.result;
          const totalSize = items.reduce((sum, item) => sum + (item.size || 0), 0);

          resolve({
            memoryCount,
            localStorageCount: items.length, // Renamed but keeps API
            indexedDBCount: items.length,
            totalSizeKB: Math.round(totalSize / 1024),
            totalSizeMB: (totalSize / 1024 / 1024).toFixed(2),
            maxSizeMB: (this.maxCacheSize / 1024 / 1024).toFixed(2),
            percentUsed: ((totalSize / this.maxCacheSize) * 100).toFixed(1),
            indexedDB: true
          });
        };

        request.onerror = () => reject(request.error);
      });
    } catch (error) {
      console.error('Error getting cache info:', error);
      return {
        memoryCount,
        localStorageCount: 0,
        totalSizeKB: 0,
        indexedDB: false,
        error: error.message
      };
    }
  }

  // IndexedDB helper methods
  async getFromDB(key) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readonly');
      const objectStore = transaction.objectStore(this.storeName);
      const request = objectStore.get(key);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async saveToDB(item) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const objectStore = transaction.objectStore(this.storeName);
      const request = objectStore.put(item);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async deleteFromDB(key) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readwrite');
      const objectStore = transaction.objectStore(this.storeName);
      const request = objectStore.delete(key);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}

// Create a singleton instance
const imageCache = new ImageCache();

// Expose debug functions
if (typeof window !== 'undefined') {
  window.getImageCacheStats = async () => {
    const stats = await imageCache.getCacheInfo();
    console.table(stats);
    return stats;
  };

  window.clearImageCache = async () => {
    await imageCache.clearCache();
    console.log('✅ Image cache cleared');
  };
}

export default imageCache;