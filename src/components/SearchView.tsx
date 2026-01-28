import { useState, useEffect, useRef, useCallback } from "react";
import { SearchBar } from "./SearchBar";
import { MovieCard } from "./MovieCard";
import { UserContextPanel } from "./UserContextPanel";
import { Film, AlertCircle, Loader2 } from "lucide-react";
import { api } from "@/services/api";
import type { UserContext, PersonalizedSearchResult } from "@/types/api";
import { Alert, AlertDescription } from "./ui/alert";
import { getMovieLensImage } from "@/lib/movie-image";

interface SearchViewProps {
  user: { id: number };
}

export function SearchView({ user }: SearchViewProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PersonalizedSearchResult[]>([]);
  const [userContext, setUserContext] = useState<UserContext | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  
  const observerTarget = useRef<HTMLDivElement>(null);

  // Fetch user context on mount
  useEffect(() => {
    const fetchUserContext = async () => {
      try {
        const context = await api.users.getContext(user.id);
        setUserContext(context);
      } catch (err) {
        console.error('Failed to fetch user context:', err);
      }
    };
    fetchUserContext();
  }, [user.id]);

  // Load more results
  const loadMore = useCallback(async () => {
    if (!query.trim() || isLoadingMore || !hasMore) return;

    setIsLoadingMore(true);
    
    try {
      const response = await api.search.personalized({
        user_id: user.id,
        q: query,
        size: 20,
        page: currentPage + 1,
        candidate_size: 100,
        include_explanation: true,
      });
      
      setResults(prev => [...prev, ...response.results]);
      setCurrentPage(response.page);
      setTotalPages(response.total_pages);
      setHasMore(response.page < response.total_pages);
    } catch (err) {
      console.error('Failed to load more results:', err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [query, user.id, currentPage, hasMore, isLoadingMore]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, isLoadingMore, loadMore]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setError(null);
      setCurrentPage(1);
      setTotalPages(1);
      setHasMore(false);
      return;
    }

    const searchMovies = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await api.search.personalized({
          user_id: user.id,
          q: query,
          size: 20,
          page: 1,
          candidate_size: 100,
          include_explanation: true,
        });
        setResults(response.results);
        setCurrentPage(response.page);
        setTotalPages(response.total_pages);
        setHasMore(response.page < response.total_pages);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to search movies';
        setError(message);
        setResults([]);
        setHasMore(false);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchMovies, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, user.id]);

  return (
    <div className="container py-8">
      <div className="flex gap-8">
        {/* Main content */}
        <div className="flex-1">
          <div className="mb-8">
            <SearchBar 
              value={query} 
              onChange={setQuery} 
              placeholder="Search movies by title or genre... (try 'sci-fi' or 'action')"
            />
          </div>

          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!query.trim() ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Film className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-display font-semibold mb-2">
                Search Movies
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Type a movie title or genre to search. Results are personalized for you.
              </p>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[2/3] rounded-lg bg-muted mb-3" />
                  <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : results.length > 0 ? (
            <>
              <div className="mb-4 text-sm text-muted-foreground">
                Found {results.length} of {totalPages > 1 ? `${currentPage * 20}+` : results.length} personalized results
                {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {results.map((result, index) => (
                  <div 
                    key={`${result.movie.movie_id}-${index}`} 
                    className="animate-slide-up"
                    style={{ animationDelay: `${(index % 20) * 50}ms` }}
                  >
                    <MovieCard 
                      movie={{
                        id: result.movie.movie_id,
                        title: result.movie.title,
                        year: result.movie.release_year || 0,
                        genres: result.movie.genres,
                        poster: getMovieLensImage(
                          result.movie.movie_id,
                          result.movie.title,
                          undefined, // imdbUrl not available from search results
                          result.movie.release_year
                        ),
                        score: result.final_score,
                        rank: index + 1,
                      }} 
                      showScore 
                      explanation={result.explanation || undefined}
                    />
                  </div>
                ))}
              </div>
              
              {/* Infinite scroll trigger */}
              {hasMore && (
                <div ref={observerTarget} className="flex justify-center py-8">
                  {isLoadingMore && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Loading more results...</span>
                    </div>
                  )}
                </div>
              )}
              
              {!hasMore && results.length > 20 && (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  All results loaded
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                No movies found for "{query}"
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          <div className="sticky top-24">
            <h4 className="text-xs uppercase tracking-wide text-muted-foreground mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              User Context
            </h4>
            {userContext && <UserContextPanel user={userContext} />}
          </div>
        </aside>
      </div>
    </div>
  );
}
