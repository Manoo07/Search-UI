/**
 * Movie Poster Image Service
 * Fetches real movie posters from OMDb API with fallbacks
 */

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

// In-memory cache for poster URLs
interface PosterCacheEntry {
  url: string;
  timestamp: number;
}

const posterUrlCache = new Map<string, PosterCacheEntry>();
const CACHE_DURATION = 1000 * 60 * 60 * 24; // 24 hours

/**
 * Fetch movie poster from OMDb API
 */
export async function fetchMoviePoster(
  title: string,
  year?: number | null,
  imdbId?: string | null
): Promise<string> {
  const cacheKey = imdbId || `${title}-${year}`;
  
  // Check cache first
  const cached = posterUrlCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.url;
  }

  // If no API key configured, return fallback
  if (!OMDB_API_KEY) {
    const fallback = getFallbackPosterUrl(title, year);
    posterUrlCache.set(cacheKey, { url: fallback, timestamp: Date.now() });
    return fallback;
  }

  try {
    // Build query parameters
    const params = new URLSearchParams({
      apikey: OMDB_API_KEY,
      ...(imdbId ? { i: imdbId } : { t: title, y: year?.toString() || '' }),
    });

    const response = await fetch(`${OMDB_BASE_URL}?${params}`);
    const data = await response.json();

    if (data.Response === 'True' && data.Poster && data.Poster !== 'N/A') {
      // Cache and return the poster URL
      posterUrlCache.set(cacheKey, { url: data.Poster, timestamp: Date.now() });
      return data.Poster;
    }
  } catch (error) {
    console.error('Failed to fetch poster from OMDb:', error);
  }

  // Fallback to generated poster
  const fallback = getFallbackPosterUrl(title, year);
  posterUrlCache.set(cacheKey, { url: fallback, timestamp: Date.now() });
  return fallback;
}

/**
 * Generate fallback poster with better visual appeal
 * Uses a gradient background with movie details
 */
export function getFallbackPosterUrl(
  movieTitle: string,
  year?: number | null
): string {
  // Generate a deterministic color based on title hash
  const colors = [
    '1e3a8a', // dark blue
    '581c87', // dark purple
    '9f1239', // dark pink
    '92400e', // dark amber
    '065f46', // dark emerald
    '164e63', // dark cyan
    '991b1b', // dark red
    '3730a3', // dark indigo
  ];

  const hash = movieTitle.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const colorIndex = hash % colors.length;
  const bgColor = colors[colorIndex];
  const fgColor = 'f3f4f6';

  // Extract main title (remove year if present)
  const cleanTitle = movieTitle.replace(/\s*\(\d{4}\)\s*$/, '').substring(0, 30);
  const encodedTitle = encodeURIComponent(cleanTitle);
  const yearText = year ? `+(${year})` : '';
  
  return `https://via.placeholder.com/300x450/${bgColor}/${fgColor}?text=${encodedTitle}${yearText}`;
}

/**
 * Clear the poster cache
 */
export function clearPosterCache(): void {
  posterUrlCache.clear();
}
