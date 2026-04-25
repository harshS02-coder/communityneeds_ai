# Frontend README

## Quick Start

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Pages

- `/` - Home page with feature overview
- `/dashboard` - Real-time needs dashboard with urgency scoring
- `/needs` - Browse all community needs
- `/volunteers` - Volunteer registration form
- `/intake` - Multi-channel need reporting (form, OCR, SMS)
- `/impact` - Impact analytics and reports

## Tech Stack

- **Framework**: Next.js 14 App Router
- **Styling**: Tailwind CSS
- **State**: Zustand
- **UI Icons**: Lucide React
- **Backend**: FastAPI (running on port 8000)
- **Database**: Firestore
- **Auth**: Firebase Authentication

## Key Files

- `lib/firebase.ts` - Firebase SDK initialization
- `lib/api.ts` - API client for backend endpoints
- `lib/store.ts` - Global state management
- `components/` - Reusable React components

## Environment Variables

Create `.env.local` with:
```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Development

- `npm run dev` - Start dev server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run lint` - Run ESLint

## Deployment

Ready to deploy to Vercel with zero config:
```bash
git push  # Vercel auto-deploys on push
```
