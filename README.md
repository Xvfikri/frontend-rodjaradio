# Radio Frontend

Frontend application for the Radio Streaming Website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🏠 Home page with hero section
- 📻 Live streaming player with metadata
- 📰 News articles (list and detail pages)
- 🎙️ Program schedule
- 💰 Rate card/advertising packages
- 🎨 Responsive design with Tailwind CSS
- ⚡ Server-side rendering with Next.js
- 🔄 Real-time metadata updates

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Data Fetching**: Native Fetch API

## Prerequisites

- Node.js 18+ or 20+
- Backend API running (see radio-backend)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
# Edit .env.local with your configuration
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Pages

- `/` - Home page
- `/listen` - Live streaming player
- `/news` - News articles list
- `/news/[slug]` - News article detail
- `/programs` - Program schedule
- `/rate-card` - Advertising packages

## Environment Variables

See `.env.local.example` for all available configuration options:

- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_STREAM_URL` - Icecast stream URL
- `NEXT_PUBLIC_SITE_NAME` - Site name

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── listen/            # Live streaming
│   ├── news/              # News pages
│   ├── programs/          # Programs page
│   └── rate-card/         # Rate card page
├── components/
│   └── layout/            # Layout components
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities and API client
└── styles/                # Global styles
```

## Development

The frontend communicates with the backend API for all data. Make sure the backend is running before starting the frontend.

### API Integration

All API calls are centralized in `src/lib/api.ts`. The application uses:
- Server-side rendering for SEO-optimized pages
- Client-side polling for real-time metadata
- Custom hooks for stream status

### Styling

The project uses Tailwind CSS with a custom color palette. Modify `tailwind.config.js` to customize the theme.

## Building for Production

```bash
npm run build
npm start
```

## License

MIT
