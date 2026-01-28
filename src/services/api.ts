/**
 * MovieRec API Service Functions
 * All API calls to the backend
 */

import { apiClient } from '@/lib/api-client';
import type {
  User,
  UserContext,
  Movie,
  MovieList,
  Rating,
  MovieStatistics,
  SearchResponse,
  PersonalizedSearchResponse,
  ComparisonResponse,
  ListMoviesParams,
  ListUsersParams,
  SearchParams,
  PersonalizedSearchParams,
  CompareSearchParams,
  SearchSuggestParams,
} from '@/types/api';

// ==================== System Endpoints ====================

export const health = {
  check: () => apiClient<{ status: string; service: string; version: string }>('/api/v1/health'),
};

// ==================== User Endpoints ====================

export const users = {
  /**
   * Get user by ID
   */
  getById: (userId: number) => 
    apiClient<User>(`/api/v1/users/${userId}`),

  /**
   * List all users with pagination
   */
  list: (params?: ListUsersParams) => {
    const queryParams = new URLSearchParams();
    if (params?.skip !== undefined) queryParams.set('skip', params.skip.toString());
    if (params?.limit !== undefined) queryParams.set('limit', params.limit.toString());
    const query = queryParams.toString();
    return apiClient<User[]>(`/api/v1/users${query ? `?${query}` : ''}`);
  },

  /**
   * Get user context for personalization
   */
  getContext: (userId: number) =>
    apiClient<UserContext>(`/api/v1/users/${userId}/context`),

  /**
   * Get user's ratings
   */
  getRatings: (userId: number, params?: { skip?: number; limit?: number }) => {
    const queryParams = new URLSearchParams();
    if (params?.skip !== undefined) queryParams.set('skip', params.skip.toString());
    if (params?.limit !== undefined) queryParams.set('limit', params.limit.toString());
    const query = queryParams.toString();
    return apiClient<Rating[]>(`/api/v1/users/${userId}/ratings${query ? `?${query}` : ''}`);
  },
};

// ==================== Movie Endpoints ====================

export const movies = {
  /**
   * List all movies with pagination and optional genre filter
   */
  list: (params?: ListMoviesParams) => {
    const queryParams = new URLSearchParams();
    if (params?.skip !== undefined) queryParams.set('skip', params.skip.toString());
    if (params?.limit !== undefined) queryParams.set('limit', params.limit.toString());
    if (params?.genre) queryParams.set('genre', params.genre);
    const query = queryParams.toString();
    return apiClient<MovieList>(`/api/v1/movies${query ? `?${query}` : ''}`);
  },

  /**
   * Get movie by ID
   */
  getById: (movieId: number) =>
    apiClient<Movie>(`/api/v1/movies/${movieId}`),

  /**
   * Search movies by title
   */
  searchByTitle: (title: string, limit: number = 10) =>
    apiClient<Movie[]>(`/api/v1/movies/search/${encodeURIComponent(title)}?limit=${limit}`),

  /**
   * Get movie's ratings
   */
  getRatings: (movieId: number, params?: { skip?: number; limit?: number }) => {
    const queryParams = new URLSearchParams();
    if (params?.skip !== undefined) queryParams.set('skip', params.skip.toString());
    if (params?.limit !== undefined) queryParams.set('limit', params.limit.toString());
    const query = queryParams.toString();
    return apiClient<Rating[]>(`/api/v1/movies/${movieId}/ratings${query ? `?${query}` : ''}`);
  },

  /**
   * Get movie rating statistics
   */
  getStatistics: (movieId: number) =>
    apiClient<MovieStatistics>(`/api/v1/movies/${movieId}/statistics`),
};

// ==================== Genre Endpoints ====================

export const genres = {
  /**
   * List all available genres
   */
  list: () => apiClient<string[]>('/api/v1/genres'),
};

// ==================== Search Endpoints ====================

export const search = {
  /**
   * Unpersonalized text-based search
   */
  search: (params: SearchParams) => {
    const queryParams = new URLSearchParams();
    queryParams.set('q', params.q);
    if (params.genres) queryParams.set('genres', params.genres.join(','));
    if (params.size !== undefined) queryParams.set('size', params.size.toString());
    if (params.boost_popular !== undefined) queryParams.set('boost_popular', params.boost_popular.toString());
    if (params.boost_highly_rated !== undefined) queryParams.set('boost_highly_rated', params.boost_highly_rated.toString());
    return apiClient<SearchResponse>(`/api/v1/search?${queryParams.toString()}`);
  },

  /**
   * Get search suggestions for auto-complete
   */
  suggest: (params: SearchSuggestParams) => {
    const queryParams = new URLSearchParams();
    queryParams.set('q', params.q);
    if (params.size !== undefined) queryParams.set('size', params.size.toString());
    return apiClient<string[]>(`/api/v1/search/suggest?${queryParams.toString()}`);
  },

  /**
   * Personalized search with re-ranking
   */
  personalized: (params: PersonalizedSearchParams) => {
    const queryParams = new URLSearchParams();
    queryParams.set('user_id', params.user_id.toString());
    queryParams.set('q', params.q);
    if (params.size !== undefined) queryParams.set('size', params.size.toString());
    if (params.page !== undefined) queryParams.set('page', params.page.toString());
    if (params.candidate_size !== undefined) queryParams.set('candidate_size', params.candidate_size.toString());
    if (params.include_explanation !== undefined) queryParams.set('include_explanation', params.include_explanation.toString());
    return apiClient<PersonalizedSearchResponse>(`/api/v1/search/personalized?${queryParams.toString()}`);
  },

  /**
   * Compare unpersonalized vs personalized search
   */
  compare: (params: CompareSearchParams) => {
    const queryParams = new URLSearchParams();
    queryParams.set('user_id', params.user_id.toString());
    queryParams.set('q', params.q);
    if (params.size !== undefined) queryParams.set('size', params.size.toString());
    if (params.page !== undefined) queryParams.set('page', params.page.toString());
    if (params.candidate_size !== undefined) queryParams.set('candidate_size', params.candidate_size.toString());
    return apiClient<ComparisonResponse>(`/api/v1/search/compare?${queryParams.toString()}`);
  },
};

// Export a single API object for convenience
export const api = {
  health,
  users,
  movies,
  genres,
  search,
};

export default api;
