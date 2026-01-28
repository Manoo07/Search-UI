# API Integration Guide

## Overview

The frontend is now fully integrated with the MovieRec API backend. This document explains the integration architecture and how to use it.

## Architecture

### API Client (`src/lib/api-client.ts`)
- Base configuration for all API calls
- Centralized error handling
- Automatic JSON parsing
- Environment-based URL configuration

### Type Definitions (`src/types/api.ts`)
- TypeScript interfaces matching the OpenAPI schema
- Includes all request/response types
- Type-safe API interactions

### API Services (`src/services/api.ts`)
- Organized service functions for each API endpoint
- Groups: `health`, `users`, `movies`, `genres`, `search`
- Easy-to-use function calls with proper typing

## Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Update this URL based on your backend deployment.

## API Endpoints Used

### User Endpoints
- `GET /api/v1/users/{user_id}/context` - Fetch user context for personalization
- Used in: `SearchView`, `ComparisonView`, `Index` page

### Search Endpoints

#### Personalized Search
- `GET /api/v1/search/personalized`
- Parameters:
  - `user_id`: User ID for personalization
  - `q`: Search query
  - `size`: Number of results (default: 10)
  - `candidate_size`: Candidate pool size (default: 100)
  - `include_explanation`: Include ranking explanations (default: true)
- Used in: `SearchView` component

#### Comparison Search
- `GET /api/v1/search/compare`
- Parameters:
  - `user_id`: User ID
  - `q`: Search query
  - `size`: Number of results per strategy (default: 10)
  - `candidate_size`: Candidate pool size (default: 100)
- Used in: `ComparisonView` component
- Returns both unpersonalized and personalized results

## Component Updates

### SearchView (`src/components/SearchView.tsx`)
- Fetches user context on mount
- Performs personalized search with debouncing (300ms)
- Displays personalized movie results
- Shows ranking explanations via tooltip
- Error handling with user feedback

### ComparisonView (`src/components/ComparisonView.tsx`)
- Fetches user context on mount
- Compares unpersonalized vs personalized search
- Displays side-by-side strategy columns
- Shows differences in ranking

### UserContextPanel (`src/components/UserContextPanel.tsx`)
- Updated to use `UserContext` type from API
- Displays:
  - User demographics (age, gender, occupation)
  - Top 3 favorite genres
  - Recent likes (4-5 star ratings)
  - Activity metrics (total ratings, average rating)

### MovieCard (`src/components/MovieCard.tsx`)
- Added `explanation` prop
- Shows info icon with tooltip for ranking explanation
- Displays personalized scores

### Index Page (`src/pages/Index.tsx`)
- Loads sample users on mount
- Fetches user contexts for display names
- Fallback handling if API is unavailable

## Usage Examples

### Fetching User Context

```typescript
import { api } from '@/services/api';

const userContext = await api.users.getContext(42);
console.log(userContext.top_genres); // ["Action", "Sci-Fi", "Thriller"]
```

### Personalized Search

```typescript
import { api } from '@/services/api';

const results = await api.search.personalized({
  user_id: 42,
  q: "space action",
  size: 10,
  include_explanation: true,
});

results.results.forEach(result => {
  console.log(result.movie.title);
  console.log(result.explanation); // Why this movie was ranked
});
```

### Comparison Search

```typescript
import { api } from '@/services/api';

const comparison = await api.search.compare({
  user_id: 42,
  q: "romantic comedy",
  size: 10,
});

console.log(comparison.unpersonalized); // Text relevance only
console.log(comparison.personalized);   // Re-ranked with user context
console.log(comparison.comparison_summary); // Differences
```

## Error Handling

All API calls include error handling:

```typescript
try {
  const results = await api.search.personalized({ ... });
  // Handle success
} catch (err: any) {
  if (err.status === 404) {
    // User not found
  } else if (err.status === 0) {
    // Network error (API down)
  } else {
    // Other error
  }
  console.error(err.message);
}
```

Components display error messages using the Alert component from shadcn/ui.

## Loading States

All data-fetching components implement loading states:
- Skeleton loaders while fetching data
- Spinner for initial page load
- Prevents layout shift

## Development

### Running the Application

1. Start the backend API (ensure it's running on `http://localhost:8000`)
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`
4. Open `http://localhost:8080`

### Testing API Integration

Check if the API is accessible:

```typescript
import { api } from '@/services/api';

const health = await api.health.check();
console.log(health); // { status: "healthy", service: "MovieRec API", version: "1.0.0" }
```

## Features

✅ Real-time personalized search  
✅ User context-aware ranking  
✅ Side-by-side strategy comparison  
✅ Ranking explanations  
✅ Error handling and fallbacks  
✅ Loading states and skeletons  
✅ Debounced search queries  
✅ Type-safe API calls  

## Troubleshooting

### API Connection Issues

If you see "Failed to search movies" or network errors:

1. Check if backend is running: `curl http://localhost:8000/api/v1/health`
2. Verify `VITE_API_BASE_URL` in `.env`
3. Check browser console for CORS errors
4. Ensure backend allows requests from `http://localhost:8080`

### User Not Found (404)

The MovieLens dataset has users 1-943. The app uses sample user IDs:
[1, 42, 87, 100, 156, 200, 300, 400, 500, 600]

### Empty Search Results

- Try broader queries: "action", "comedy", "space"
- Check if Elasticsearch is running on the backend
- Verify movie indexing is complete

## Next Steps

Potential enhancements:
- Add genre filters to search
- Implement search suggestions (autocomplete)
- Add movie details modal
- Implement rating submission
- Add search history
- Implement pagination for large result sets
