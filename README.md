# Context Based Search PoC

A proof-of-concept React application for comparing different search strategies and viewing movie recommendations with user context. Built with modern web technologies and integrated with the MovieRec API backend.

## Features

- 🔍 **Personalized Search** - Search movies with AI-powered personalization based on user preferences
- 📊 **Strategy Comparison** - Side-by-side comparison of unpersonalized vs personalized ranking
- 👤 **User Context** - Rich user profiles with top genres, recent likes, and activity metrics
- 💡 **Ranking Explanations** - Understand why movies are ranked the way they are
- ⚡ **Real-time Results** - Fast, debounced search with loading states
- 🎨 **Modern UI** - Beautiful, responsive interface with shadcn/ui components

## Project Technologies

This project is built with:

- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe development
- **React** - UI library with hooks
- **shadcn/ui** - Beautiful, accessible component library
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Query** - Server state management (ready to use)
- **Lucide Icons** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 16+ & npm - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- MovieRec API backend running (default: `http://localhost:8000`)

### Installation

```sh
# Install dependencies
npm install

# Configure API endpoint (optional - defaults to http://localhost:8000)
cp .env.example .env
# Edit .env and add your OMDb API key for movie posters:
# VITE_OMDB_API_KEY=your_key_here
# Get free API key at: https://www.omdbapi.com/apikey.aspx
# See POSTER_SETUP.md for detailed instructions
```
cp .env.example .env
# Edit .env if your backend is on a different URL

# Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Backend Setup

Ensure the MovieRec API backend is running before starting the frontend:

```sh
# Backend should be accessible at:
curl http://localhost:8000/api/v1/health

# Expected response:
# {"status":"healthy","service":"MovieRec API","version":"1.0.0"}
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:dev` - Build for development environment
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality
- `npm run test` - Run tests once
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn/ui base components
│   ├── Header.tsx      # App header with user selector
│   ├── SearchView.tsx  # Personalized search view
│   ├── ComparisonView.tsx  # Strategy comparison view
│   ├── MovieCard.tsx   # Movie display card
│   └── UserContextPanel.tsx  # User info panel
├── pages/              # Page components
│   ├── Index.tsx       # Main page
│   └── NotFound.tsx    # 404 page
├── services/           # API integration
│   └── api.ts          # API service functions
├── types/              # TypeScript types
│   └── api.ts          # API type definitions
├── lib/                # Utilities
│   ├── api-client.ts   # API client configuration
│   └── utils.ts        # Helper functions
├── hooks/              # Custom React hooks
├── data/               # Mock data (legacy)
└── main.tsx            # App entry point
```

## API Integration

The frontend integrates with the MovieRec API for:

- **User Context** - Fetching user demographics, preferences, and activity
- **Personalized Search** - Re-ranking search results based on user context
- **Comparison** - Side-by-side view of different ranking strategies

See [API_INTEGRATION.md](./API_INTEGRATION.md) for detailed documentation.

## Environment Variables

Create a `.env` file in the project root:

```env
# Backend API URL
VITE_API_BASE_URL=http://localhost:8000
```

## Development

### Code Style

The project uses ESLint for code quality. Run linting before committing:

```sh
npm run lint
```

### Components

All UI components are built with shadcn/ui, a collection of re-usable components built with Radix UI and Tailwind CSS. Components are located in `src/components/ui/`.

### Type Safety

The project is fully typed with TypeScript. API types are generated from the OpenAPI schema and located in `src/types/api.ts`.

## Deployment

Build the production bundle:

```sh
npm run build
```

The output will be in the `dist/` directory. Deploy to any static hosting service:

- Vercel
- Netlify  
- GitHub Pages
- AWS S3 + CloudFront
- Any static file server

### Environment Configuration

For production deployment, set the `VITE_API_BASE_URL` environment variable to your backend API URL:

```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

## Troubleshooting

### API Connection Issues

**Error: "Failed to search movies" or network errors**

1. Verify backend is running: `curl http://localhost:8000/api/v1/health`
2. Check `.env` file has correct `VITE_API_BASE_URL`
3. Ensure backend allows CORS from frontend origin
4. Check browser console for detailed error messages

### User Not Found

The MovieLens dataset includes users 1-943. The app uses these sample user IDs:
`[1, 42, 87, 100, 156, 200, 300, 400, 500, 600]`

### Empty Search Results

- Try broader queries: "action", "comedy", "space"
- Verify Elasticsearch is running on the backend
- Check that movies are indexed in Elasticsearch

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is part of the MovieRec recommendation system.

