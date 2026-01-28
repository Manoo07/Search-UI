/**
 * TypeScript types generated from MovieRec API OpenAPI schema
 */

// User Types
export interface User {
  id: number;
  age: number;
  gender: 'M' | 'F';
  occupation: string;
  zip_code: string;
}

export interface RecentLike {
  movie_id: number;
  title: string;
  rating: number;
  genres?: string[];
}

export interface UserContext {
  user_id: number;
  username: string;
  age: number;
  gender: 'M' | 'F';
  occupation: string;
  top_genres: string[];
  recent_likes: RecentLike[];
  activity_level: 'Low' | 'Medium' | 'High' | 'Very High';
  total_ratings: number;
  average_rating: number;
  rating_distribution: Record<string, number>;
}

// Movie Types
export interface Movie {
  id: number;
  title: string;
  release_date?: string | null;
  imdb_url?: string | null;
  genres: string[];
}

export interface MovieList {
  movies: Movie[];
  total: number;
  skip: number;
  limit: number;
}

// Rating Types
export interface Rating {
  id: number;
  user_id: number;
  movie_id: number;
  rating: number;
  timestamp: number;
}

export interface MovieStatistics {
  count: number;
  average: number;
  min: number;
  max: number;
}

// Search Types
export interface MovieSearchResult {
  movie_id: number;
  title: string;
  genres: string[];
  release_year?: number | null;
  popularity: number;
  rating_count: number;
  average_rating: number;
  relevance_score: number;
}

export interface SearchResponse {
  query: string;
  total: number;
  results: MovieSearchResult[];
  is_personalized: boolean;
  message?: string;
}

export interface PersonalizedSearchResult {
  movie: MovieSearchResult;
  final_score: number;
  original_score: number;
  signals?: Record<string, number> | null;
  signal_weights?: Record<string, number> | null;
  explanation?: string | null;
}

export interface PersonalizedSearchResponse {
  query: string;
  user_id: number;
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  results: PersonalizedSearchResult[];
  is_personalized: boolean;
  message?: string;
}

export interface ComparisonResponse {
  query: string;
  user_id: number;
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  user_context: Partial<UserContext>;
  unpersonalized: MovieSearchResult[];
  personalized: PersonalizedSearchResult[];
  comparison_summary: Record<string, string | number | boolean>;
}

// API Request Parameters
export interface ListMoviesParams {
  skip?: number;
  limit?: number;
  genre?: string | null;
}

export interface ListUsersParams {
  skip?: number;
  limit?: number;
}

export interface SearchParams {
  q: string;
  genres?: string[] | null;
  size?: number;
  boost_popular?: boolean;
  boost_highly_rated?: boolean;
}

export interface PersonalizedSearchParams {
  user_id: number;
  q: string;
  size?: number;
  page?: number;
  candidate_size?: number;
  include_explanation?: boolean;
}

export interface CompareSearchParams {
  user_id: number;
  q: string;
  size?: number;
  page?: number;
  candidate_size?: number;
}

export interface SearchSuggestParams {
  q: string;
  size?: number;
}
