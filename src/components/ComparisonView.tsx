import { useState, useEffect, useRef, useCallback } from "react";
import { SearchBar } from "./SearchBar";
import { StrategyColumn } from "./StrategyColumn";
import { UserContextPanel } from "./UserContextPanel";
import { Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { api } from "@/services/api";
import type { UserContext, ComparisonResponse, MovieSearchResult, PersonalizedSearchResult } from "@/types/api";
import { Alert, AlertDescription } from "./ui/alert";
import { getMovieLensImage } from "@/lib/movie-image";

interface ComparisonViewProps {
  user: { id: number };
}

interface Strategy {
  id: string;
  name: string;
  description: string;
  color: string;
}

const strategies: Strategy[] = [
  {
    id: "unpersonalized",
    name: "Unpersonalized",
    description: "Text relevance only (Elasticsearch)",
    color: "gray",
  },
  {
    id: "personalized",
    name: "Personalized",
    description: "Re-ranked with user context",
    color: "blue",
  },
];

export function ComparisonView({ user }: ComparisonViewProps) {
  const [query, setQuery] = useState("");
  const [unpersonalizedResults, setUnpersonalizedResults] = useState<MovieSearchResult[]>([]);
  const [personalizedResults, setPersonalizedResults] = useState<PersonalizedSearchResult[]>([]);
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
      const response = await api.search.compare({
        user_id: user.id,
        q: query,
        size: 10,
        page: currentPage + 1,
        candidate_size: 100,
      });
      
      setUnpersonalizedResults(prev => [...prev, ...response.unpersonalized]);
      setPersonalizedResults(prev => [...prev, ...response.personalized]);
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
      setUnpersonalizedResults([]);
      setPersonalizedResults([]);
      setError(null);
      setCurrentPage(1);
      setTotalPages(1);
      setHasMore(false);
      return;
    }

    const compareSearch = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await api.search.compare({
          user_id: user.id,
          q: query,
          size: 10,
          page: 1,
          candidate_size: 100,
        });
        setUnpersonalizedResults(response.unpersonalized);
        setPersonalizedResults(response.personalized);
        setCurrentPage(response.page);
        setTotalPages(response.total_pages);
        setHasMore(response.page < response.total_pages);
      } catch (err: any) {
        setError(err.message || 'Failed to compare search strategies');
        setUnpersonalizedResults([]);
        setPersonalizedResults([]);
        setHasMore(false);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(compareSearch, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, user.id]);

  // Convert API results to movie format for StrategyColumn
  const getMoviesForStrategy = (strategyId: string) => {
    const results = strategyId === "unpersonalized" 
      ? unpersonalizedResults 
      : personalizedResults.map(r => r.movie);

    return results.map((result, index) => ({
      id: result.movie_id,
      title: result.title,
      year: result.release_year || 0,
      genres: result.genres,
      poster: getMovieLensImage(result.movie_id, result.title, result.imdb_url, result.release_year),
      score: result.relevance_score,
      rank: index + 1,
    }));
  };

  return (
    <div className="container py-8">
      <div className="mb-8">
        <SearchBar 
          value={query} 
          onChange={setQuery} 
          placeholder="Compare ranking strategies... (try 'sci-fi action')"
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
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-display font-semibold mb-2">
            Compare Re-ranking Strategies
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-6">
            Enter a search query to see how different ranking strategies reorder the same set of candidates.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            {strategies.map((s) => (
              <div key={s.id} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full bg-${s.color}-500`} />
                <span className="text-muted-foreground">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex gap-6">
          {/* Strategy columns */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            {strategies.map((strategy) => (
              <StrategyColumn
                key={strategy.id}
                strategy={strategy}
                movies={getMoviesForStrategy(strategy.id)}
                isLoading={isLoading}
              />
            ))}
            
            {/* Infinite scroll trigger - spans both columns */}
            {hasMore && !isLoading && (
              <div ref={observerTarget} className="col-span-full flex justify-center py-8">
                {isLoadingMore && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Loading more results...</span>
                  </div>
                )}
              </div>
            )}
            
            {!hasMore && unpersonalizedResults.length > 10 && !isLoading && (
              <div className="col-span-full text-center py-8 text-sm text-muted-foreground">
                All results loaded (Page {currentPage} of {totalPages})
              </div>
            )}
          </div>

          {/* User context sidebar */}
          <aside className="hidden xl:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-4">
              <div>
                <h4 className="text-xs uppercase tracking-wide text-muted-foreground mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  User Context
                </h4>
                {userContext && <UserContextPanel user={userContext} showComparisonNote={true} />}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
