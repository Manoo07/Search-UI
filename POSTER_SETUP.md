# Movie Poster Setup Guide

## Overview
The application now fetches real movie posters from the OMDb (Open Movie Database) API instead of using placeholder images.

## Getting Your OMDb API Key

### Step 1: Register for Free API Key
1. Visit [OMDb API Key Registration](https://www.omdbapi.com/apikey.aspx)
2. Select **FREE!** plan (1,000 daily requests)
3. Enter your email address
4. Click "Submit"

### Step 2: Verify Your Email
1. Check your inbox for an email from OMDb
2. Click the verification link in the email
3. Your API key will be displayed on the confirmation page
4. **Save your API key** - you'll need it in the next step

### Step 3: Configure Your Environment

Add your API key to `.env`:

```bash
# MovieRec API Configuration
VITE_API_BASE_URL=http://localhost:8000

# OMDb API Configuration (for movie posters)
VITE_OMDB_API_KEY=your_actual_api_key_here
```

Replace `your_actual_api_key_here` with the API key you received.

### Step 4: Restart Development Server

After adding the API key, restart your development server:

```bash
bun run dev
```

## How It Works

### Poster Fetching Strategy

The poster service uses a multi-layered approach:

1. **Cache Check**: First checks in-memory cache for previously fetched posters
2. **OMDb API**: If API key is configured, fetches real movie poster from OMDb
3. **Fallback**: If API fails or no key configured, generates styled placeholder

### IMDb Integration

When available, the service uses IMDb IDs from your MovieLens dataset to fetch exact movie posters:

```typescript
// Example: Movie has imdb_url like "https://www.imdb.com/title/tt0114709/"
// Service extracts IMDb ID: "tt0114709"
// Fetches poster via OMDb API using IMDb ID for accurate results
```

### Caching

- **Client-side cache**: 24-hour cache duration
- **Performance**: Prevents repeated API calls for the same movie
- **Memory-efficient**: Only caches poster URLs, not image data

## Without API Key (Fallback Mode)

If you don't configure an API key, the app will still work with styled placeholders:

- Color-coded based on movie title hash
- Shows movie title and year
- Different colors for visual variety

## API Limits

### Free Tier
- 1,000 requests per day
- Rate limit: No specific limit mentioned
- Perfect for development and small projects

### Optimization Tips

1. **Cache Duration**: 24-hour cache means each movie poster is only fetched once per day
2. **Batch Loading**: Use `preloadMovieImages()` to fetch multiple posters efficiently
3. **Fallback First**: The UI shows fallback immediately, then updates when real poster loads

## Troubleshooting

### Posters Not Loading?

1. **Check API Key**: Verify key is correctly added to `.env`
2. **Restart Server**: Environment variables require server restart
3. **Check Console**: Open browser console for error messages
4. **Verify API Limit**: Check if you've exceeded 1,000 daily requests

### Network Tab Inspection

Open browser DevTools → Network tab → Filter by "omdbapi":
- Look for `200 OK` responses
- Check response JSON for poster URLs
- Verify `apikey` parameter in requests

### Environment Variable Not Loading?

```bash
# Verify environment variable is loaded
console.log(import.meta.env.VITE_OMDB_API_KEY)
```

If undefined:
1. Ensure `.env` file is in project root
2. Variable name starts with `VITE_`
3. Server was restarted after adding key

## Example API Response

```json
{
  "Title": "Toy Story",
  "Year": "1995",
  "Poster": "https://m.media-amazon.com/images/M/MV5BMDU2ZWJlMjktMTRhMy00ZTA5LWEzNDgtYmNmZTEwZTViZWJkXkEyXkFqcGdeQXVyNDQ2OTk4MzI@._V1_SX300.jpg",
  "Response": "True"
}
```

## Code Architecture

### Files Structure

```
src/lib/
  ├── poster-service.ts    # OMDb API integration & caching
  └── movie-image.ts       # MovieLens-specific poster service

src/components/
  ├── SearchView.tsx       # Uses getMovieLensImage()
  └── ComparisonView.tsx   # Uses getMovieLensImage()
```

### API Flow

```
Component Renders
    ↓
getMovieLensImage() - Returns fallback immediately
    ↓
fetchMoviePoster() - Async call to OMDb (in background)
    ↓
Cache Updated
    ↓
Event Dispatched
    ↓
Component Re-renders with real poster
```

## Advanced Usage

### Preload Posters Before Rendering

```typescript
import { preloadMovieImages } from '@/lib/movie-image';

// Fetch all posters before rendering
const posterMap = await preloadMovieImages(movies);
```

### Clear Cache Manually

```typescript
import { clearImageCache } from '@/lib/movie-image';
import { clearPosterCache } from '@/lib/poster-service';

clearImageCache();
clearPosterCache();
```

## Alternative: No API Key Required

If you prefer not to use an API key, the fallback system provides:
- Deterministic color-coding
- Clean, professional appearance
- No external dependencies
- Zero cost

Simply leave `VITE_OMDB_API_KEY` empty or undefined.

## Support

For issues with:
- **OMDb API**: Contact OMDb support at https://www.omdbapi.com
- **This Integration**: Check browser console and Network tab for errors
- **MovieLens Data**: Ensure backend API is providing `imdb_url` field
