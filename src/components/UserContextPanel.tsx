import type { UserContext } from "@/types/api";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Film, Heart, Activity, BarChart3, Star } from "lucide-react";

interface UserContextPanelProps {
  user: UserContext;
  showComparisonNote?: boolean;
}

export function UserContextPanel({ user, showComparisonNote = false }: UserContextPanelProps) {
  const activityColor = {
    Low: "text-yellow-500",
    Medium: "text-primary",
    High: "text-blue-500",
    "Very High": "text-green-500",
  }[user.activity_level];

  const getInitials = (name: string) => {
    return name.split('#')[1] || name[0];
  };

  // Calculate rating distribution percentages
  const totalRatings = Object.values(user.rating_distribution).reduce((a, b) => a + b, 0);
  const getRatingPercentage = (count: number) => {
    return totalRatings > 0 ? ((count / totalRatings) * 100).toFixed(1) : "0.0";
  };

  return (
    <div className="user-panel space-y-4 max-h-[calc(100vh-8rem)]">
      {/* User Header - Fixed */}
      <div className="flex items-center gap-3">
        <Avatar className="w-12 h-12 border-2 border-primary/30">
          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.user_id}`} />
          <AvatarFallback>{getInitials(user.username)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{user.username}</h3>
          <span className="text-sm text-muted-foreground">
            {user.age}y • {user.gender} • {user.occupation}
          </span>
        </div>
      </div>

      {/* Scrollable Content */}
      <ScrollArea className="h-[calc(100vh-16rem)] pr-4">
        <div className="space-y-4 pt-2 border-t border-border/50">
          {/* Activity Summary */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Activity className="w-3.5 h-3.5" />
                <span className="uppercase tracking-wide">Activity</span>
              </div>
              <Badge variant="outline" className={activityColor}>
                {user.activity_level}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex flex-col p-2 rounded-lg bg-secondary/30">
                <span className="text-muted-foreground">Total Ratings</span>
                <span className="font-semibold text-base">{user.total_ratings}</span>
              </div>
              <div className="flex flex-col p-2 rounded-lg bg-secondary/30">
                <span className="text-muted-foreground">Avg Rating</span>
                <span className="font-semibold text-base">⭐ {user.average_rating.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Top Genres */}
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
              <Film className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wide">Top Genres</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {user.top_genres.map((genre) => (
                <Badge 
                  key={genre} 
                  variant="secondary"
                  className="bg-primary/10 text-primary border-primary/20"
                >
                  {genre}
                </Badge>
              ))}
            </div>
          </div>

          {/* Rating Distribution */}
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
              <BarChart3 className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wide">Rating Distribution</span>
            </div>
            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = user.rating_distribution[rating] || 0;
                const percentage = getRatingPercentage(count);
                return (
                  <div key={rating} className="flex items-center gap-2">
                    <div className="flex items-center gap-1 w-12 text-xs">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span>{rating}</span>
                    </div>
                    <div className="flex-1 h-5 bg-secondary/50 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary/80 to-primary transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-12 text-right">
                      {count} ({percentage}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Likes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Heart className="w-3.5 h-3.5" />
                <span className="uppercase tracking-wide">Recent Likes</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {user.recent_likes.length} movies
              </span>
            </div>
            <div className="space-y-2">
              {user.recent_likes.map((like) => (
                <div 
                  key={like.movie_id} 
                  className="p-2 rounded-lg bg-secondary/30 border border-border/30 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm font-medium leading-tight line-clamp-2 flex-1">
                      {like.title}
                    </h4>
                    <div className="flex items-center gap-1 shrink-0">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span className="text-xs font-medium">{like.rating}</span>
                    </div>
                  </div>
                  {like.genres && like.genres.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {like.genres.slice(0, 3).map((genre) => (
                        <span 
                          key={genre}
                          className="text-xs px-1.5 py-0.5 rounded bg-secondary text-muted-foreground"
                        >
                          {genre}
                        </span>
                      ))}
                      {like.genres.length > 3 && (
                        <span className="text-xs px-1.5 py-0.5 text-muted-foreground">
                          +{like.genres.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Note (optional) */}
          {showComparisonNote && (
            <div className="p-4 rounded-lg bg-secondary/30 border border-border/30">
              <h5 className="text-xs uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-2">
                <BarChart3 className="w-3 h-3" />
                Why results differ
              </h5>
              <p className="text-sm text-foreground/80">
                Personalized search re-ranks results using your top genres, recent likes, 
                and viewing patterns to show more relevant movies first.
              </p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
