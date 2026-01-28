export interface Movie {
  id: number;
  title: string;
  year: number;
  genres: string[];
  poster: string;
  score?: number;
  rank?: number;
}

export interface User {
  id: number;
  name: string;
  avatar: string;
  topGenres: string[];
  recentLikes: string[];
  activityLevel: 'Low' | 'Medium' | 'High';
}

export const mockUsers: User[] = [
  {
    id: 42,
    name: "Alex Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    topGenres: ["Action", "Sci-Fi", "Thriller"],
    recentLikes: ["Terminator 2", "Aliens", "Blade Runner"],
    activityLevel: "High",
  },
  {
    id: 87,
    name: "Jordan Smith",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
    topGenres: ["Comedy", "Romance", "Drama"],
    recentLikes: ["When Harry Met Sally", "The Notebook", "La La Land"],
    activityLevel: "Medium",
  },
  {
    id: 156,
    name: "Sam Rivera",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam",
    topGenres: ["Horror", "Mystery", "Thriller"],
    recentLikes: ["The Shining", "Get Out", "Se7en"],
    activityLevel: "Low",
  },
];

export const mockMovies: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    year: 2014,
    genres: ["Sci-Fi", "Drama", "Adventure"],
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 2,
    title: "The Matrix",
    year: 1999,
    genres: ["Action", "Sci-Fi"],
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  },
  {
    id: 3,
    title: "Inception",
    year: 2010,
    genres: ["Action", "Sci-Fi", "Thriller"],
    poster: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
  },
  {
    id: 4,
    title: "Blade Runner 2049",
    year: 2017,
    genres: ["Sci-Fi", "Drama"],
    poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
  },
  {
    id: 5,
    title: "Gravity",
    year: 2013,
    genres: ["Sci-Fi", "Thriller"],
    poster: "https://image.tmdb.org/t/p/w500/uPxtxhB2Fy9ihVqtBtNGHmknJqV.jpg",
  },
  {
    id: 6,
    title: "The Martian",
    year: 2015,
    genres: ["Sci-Fi", "Drama", "Adventure"],
    poster: "https://image.tmdb.org/t/p/w500/5BHuvQ6p9kfc091Z8RiFNhCwL4b.jpg",
  },
  {
    id: 7,
    title: "Arrival",
    year: 2016,
    genres: ["Sci-Fi", "Drama"],
    poster: "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
  },
  {
    id: 8,
    title: "Edge of Tomorrow",
    year: 2014,
    genres: ["Action", "Sci-Fi"],
    poster: "https://image.tmdb.org/t/p/w500/xjw5sCjrRUFbsS4FAjU9JLiJgMF.jpg",
  },
  {
    id: 9,
    title: "Guardians of the Galaxy",
    year: 2014,
    genres: ["Action", "Sci-Fi", "Comedy"],
    poster: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
  },
  {
    id: 10,
    title: "Avatar",
    year: 2009,
    genres: ["Action", "Sci-Fi", "Adventure"],
    poster: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
  },
  {
    id: 11,
    title: "Alien",
    year: 1979,
    genres: ["Horror", "Sci-Fi"],
    poster: "https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg",
  },
  {
    id: 12,
    title: "Star Wars: A New Hope",
    year: 1977,
    genres: ["Action", "Sci-Fi", "Adventure"],
    poster: "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",
  },
];

export interface Strategy {
  id: string;
  name: string;
  description: string;
  color: 'baseline' | 'cf' | 'hybrid';
}

export const strategies: Strategy[] = [
  {
    id: 'baseline',
    name: 'Baseline Search',
    description: 'Elasticsearch relevance only',
    color: 'baseline',
  },
  {
    id: 'cf_rerank',
    name: 'CF Re-rank',
    description: 'User–Item Similarity',
    color: 'cf',
  },
  {
    id: 'hybrid_rerank',
    name: 'Hybrid Re-rank',
    description: 'ES + User Vector + Genre',
    color: 'hybrid',
  },
];

// Simulate different rankings based on strategy
export function getSearchResults(query: string, userId: number): Movie[] {
  const q = query.toLowerCase();
  return mockMovies
    .filter(m => 
      m.title.toLowerCase().includes(q) ||
      m.genres.some(g => g.toLowerCase().includes(q))
    )
    .map((m, i) => ({ ...m, score: 0.95 - i * 0.05, rank: i + 1 }));
}

export function getComparisonResults(query: string, userId: number): Record<string, Movie[]> {
  const base = getSearchResults(query, userId);
  
  // Simulate different orderings per strategy
  const cfOrder = [2, 0, 4, 1, 3, 5, 7, 6, 8, 9, 10, 11];
  const hybridOrder = [3, 1, 0, 5, 2, 4, 8, 7, 6, 9, 10, 11];
  
  return {
    baseline: base.map((m, i) => ({ ...m, rank: i + 1, score: 0.95 - i * 0.04 })),
    cf_rerank: cfOrder
      .filter(i => i < base.length)
      .map((origIdx, newIdx) => ({ 
        ...base[origIdx], 
        rank: newIdx + 1, 
        score: 0.92 - newIdx * 0.035 
      })),
    hybrid_rerank: hybridOrder
      .filter(i => i < base.length)
      .map((origIdx, newIdx) => ({ 
        ...base[origIdx], 
        rank: newIdx + 1, 
        score: 0.97 - newIdx * 0.03 
      })),
  };
}
