## Music & Podcast Streaming UI (Frontend)

Vite + React + TypeScript single-page app that simulates a lightweight Spotify-style experience. It includes browsing, search, playlists, favorites, auth screens, and an HTML5 audio player with resume/like state persisted locally.

### Stack
- Vite + React + TypeScript
- Tailwind CSS + tailwindcss-animate
- React Router
- shadcn-style primitives (button/input/card) + lucide-react icons

### Features
- Browse by category and search across music/podcast items
- Playlist grid with play/shuffle
- Player bar with play/pause, next/prev, seek, volume, like, and resume-from-last-position
- Favorites view powered by liked state
- Admin demo console for upload/edit/delete (client-side mock)
- Auth pages (login/register placeholders)

### Getting Started
```bash
npm install
npm run dev
```

### Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview build
- `npm run lint` – lint (typescript-eslint)
- `npm run format` – prettier check

### Notes
- Audio and cover assets use public placeholder URLs; replace with real media in production.
- Resume positions and likes persist in `localStorage`.
