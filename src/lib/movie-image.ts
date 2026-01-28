/**
 * Advanced Movie Image Service
 * Handles MovieLens dataset movies with real poster fetching from OMDb API
 */

import { fetchMoviePoster, getFallbackPosterUrl } from './poster-service';

// In-memory cache for synchronous access
const imageCache = new Map<string, string>();

/**
 * Extract IMDb ID from IMDb URL
 */
function extractImdbId(imdbUrl: string): string | null {
  const match = imdbUrl.match(/tt(\d+)/);
  return match ? `tt${match[1]}` : null;
}

/**
 * Get poster for a MovieLens movie (synchronous with async update)
 * Returns fallback immediately, then updates with real poster when available
 */
export function getMovieLensImage(
  movieId: number,
  title: string,
  imdbUrl?: string | null,
  year?: number | null
): string {
  const cacheKey = `${movieId}-${title}`;
  
  // Return cached image if available
  const cached = imageCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  // Extract IMDb ID if available
  const imdbId = imdbUrl ? extractImdbId(imdbUrl) : null;

  // Start async fetch (won't block rendering)
  fetchMoviePoster(title, year, imdbId).then((posterUrl) => {
    imageCache.set(cacheKey, posterUrl);
    // Trigger a re-render by dispatching a custom event
    window.dispatchEvent(new CustomEvent('poster-loaded', { detail: { movieId, posterUrl } }));
  }).catch(() => {
    // Cache the fallback on error
    const fallback = getFallbackPosterUrl(title, year);
    imageCache.set(cacheKey, fallback);
  });

  // Return fallback immediately for initial render
  const fallback = getFallbackPosterUrl(title, year);
  imageCache.set(cacheKey, fallback);
  return fallback;
}

/**
 * Preload movie images in batch
 * Call this to fetch posters before rendering
 */
export async function preloadMovieImages(
  movies: Array<{ 
    movie_id: number; 
    title: string; 
    imdb_url?: string | null;
    release_year?: number | null;
  }>
): Promise<Map<number, string>> {
  const imageMap = new Map<number, string>();

  const promises = movies.map(async (movie) => {
    const imdbId = movie.imdb_url ? extractImdbId(movie.imdb_url) : null;
    try {
      const posterUrl = await fetchMoviePoster(movie.title, movie.release_year, imdbId);
      imageMap.set(movie.movie_id, posterUrl);
      imageCache.set(`${movie.movie_id}-${movie.title}`, posterUrl);
    } catch (error) {
      const fallback = getFallbackPosterUrl(movie.title, movie.release_year);
      imageMap.set(movie.movie_id, fallback);
      imageCache.set(`${movie.movie_id}-${movie.title}`, fallback);
    }
  });

  await Promise.allSettled(promises);
  return imageMap;
}

/**
 * Clear the image cache
 */
export function clearImageCache(): void {
  imageCache.clear();
}
