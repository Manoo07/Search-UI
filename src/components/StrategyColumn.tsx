import { Movie, Strategy } from "@/data/mockData";
import { MovieCard } from "./MovieCard";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";

interface StrategyColumnProps {
  strategy: Strategy;
  movies: Movie[];
  isLoading?: boolean;
}

export function StrategyColumn({ strategy, movies, isLoading }: StrategyColumnProps) {
  const colorClasses = {
    baseline: "strategy-baseline border-strategy-baseline/30",
    cf: "strategy-cf border-strategy-cf/30",
    hybrid: "strategy-hybrid border-strategy-hybrid/30",
  };

  const headerColorClasses = {
    baseline: "text-strategy-baseline",
    cf: "text-strategy-cf",
    hybrid: "text-strategy-hybrid",
  };

  const dotColorClasses = {
    baseline: "bg-strategy-baseline",
    cf: "bg-strategy-cf",
    hybrid: "bg-strategy-hybrid",
  };

  return (
    <div className={cn("strategy-column flex flex-col h-full", colorClasses[strategy.color])}>
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/30">
        <div className="flex items-center gap-2">
          <span className={cn("w-2 h-2 rounded-full", dotColorClasses[strategy.color])} />
          <h3 className={cn("font-display font-semibold", headerColorClasses[strategy.color])}>
            {strategy.name}
          </h3>
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Info className="w-4 h-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="left" className="max-w-xs">
            <p className="font-medium mb-1">{strategy.name}</p>
            <p className="text-xs text-muted-foreground">{strategy.description}</p>
          </TooltipContent>
        </Tooltip>
      </div>

      <p className="text-xs text-muted-foreground mb-4">
        {strategy.description}
      </p>

      <div className="flex-1 space-y-2 overflow-y-auto scrollbar-thin pr-1">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex gap-3 p-2 animate-pulse">
              <Skeleton className="w-16 h-28 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
          ))
        ) : movies.length > 0 ? (
          movies.map((movie, index) => (
            <div key={movie.id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
              <MovieCard movie={movie} compact showRank showScore />
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground text-sm">
            No results found
          </div>
        )}
      </div>
    </div>
  );
}
