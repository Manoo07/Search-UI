import { Movie } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";

interface MovieCardProps {
  movie: Movie;
  showRank?: boolean;
  showScore?: boolean;
  compact?: boolean;
  explanation?: string;
}

export function MovieCard({ movie, showRank = false, showScore = false, compact = false, explanation }: MovieCardProps) {
  return (
    <div className={cn(
      "movie-card group cursor-pointer",
      compact ? "flex gap-3 p-2" : "flex flex-col"
    )}>
      <div className={cn(
        "relative overflow-hidden rounded-lg bg-muted flex-shrink-0",
        compact ? "w-16 h-28" : "aspect-[2/3] w-full"
      )}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {showRank && movie.rank && (
          <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center text-sm font-bold text-primary border border-primary/30">
            {movie.rank}
          </div>
        )}
        {explanation && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center cursor-help">
                  <Info className="w-3.5 h-3.5 text-primary" />
                </div>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p className="text-sm">{explanation}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>

      <div className={cn(
        "flex flex-col",
        compact ? "flex-1 justify-center gap-1" : "p-3 gap-2"
      )}>
        <h3 className={cn(
          "font-medium leading-tight line-clamp-2",
          compact ? "text-sm" : "text-base"
        )}>
          {movie.title}
        </h3>
        
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted-foreground">{movie.year}</span>
          {showScore && movie.score && (
            <span className="score-badge">
              {(movie.score * 100).toFixed(0)}%
            </span>
          )}
        </div>

        {/* Show genres in both compact and regular mode */}
        <div className="flex flex-wrap gap-1 mt-1">
          {movie.genres.slice(0, compact ? 3 : 2).map((genre) => (
            <Badge 
              key={genre} 
              variant="secondary" 
              className={cn(
                "px-2 py-0 bg-secondary/50 border-border/30",
                compact ? "text-[10px]" : "text-xs"
              )}
            >
              {genre}
            </Badge>
          ))}
          {movie.genres.length > (compact ? 3 : 2) && (
            <span className={cn(
              "text-muted-foreground",
              compact ? "text-[10px]" : "text-xs"
            )}>
              +{movie.genres.length - (compact ? 3 : 2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
