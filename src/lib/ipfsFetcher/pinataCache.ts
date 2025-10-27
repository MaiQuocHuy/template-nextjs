// lib/ipfsCache.ts

interface CacheEntry {
  url: string;
  timestamp: number;
  mimetype: string;
}

class IPFSCacheService {
  private cache: Map<string, CacheEntry>;
  private maxAge: number; // milliseconds
  private maxSize: number; // maximum cache entries

  constructor(maxAge: number = 24 * 60 * 60 * 1000, maxSize: number = 100) {
    this.cache = new Map();
    this.maxAge = maxAge; // default 24 hours
    this.maxSize = maxSize;
  }

  private isExpired(entry: CacheEntry): boolean {
    return Date.now() - entry.timestamp > this.maxAge;
  }

  private evictOldest() {
    if (this.cache.size >= this.maxSize) {
      const oldestKey = Array.from(this.cache.entries()).sort(
        (a, b) => a[1].timestamp - b[1].timestamp
      )[0]?.[0];

      if (oldestKey) {
        const entry = this.cache.get(oldestKey);
        if (entry) {
          URL.revokeObjectURL(entry.url);
          this.cache.delete(oldestKey);
        }
      }
    }
  }

  get(cid: string): string | null {
    const entry = this.cache.get(cid);

    if (!entry) return null;

    if (this.isExpired(entry)) {
      URL.revokeObjectURL(entry.url);
      this.cache.delete(cid);
      return null;
    }

    return entry.url;
  }

  set(cid: string, url: string, mimetype: string) {
    this.evictOldest();

    this.cache.set(cid, {
      url,
      timestamp: Date.now(),
      mimetype,
    });
  }

  clear() {
    this.cache.forEach((entry) => URL.revokeObjectURL(entry.url));
    this.cache.clear();
  }

  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      entries: Array.from(this.cache.keys()),
    };
  }
}

// Singleton instance
export const ipfsCache = new IPFSCacheService();
