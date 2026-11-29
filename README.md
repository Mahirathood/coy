# Coy Discover

A Tinder-style dating app built with React, Vite, TailwindCSS, and Express.js.

## Features

- **Discover**: Swipe through profiles (like/pass with drag gestures)
- **Matches**: View mutual matches
- **Real-time feedback**: Match modal on mutual like
- **Persistent storage**: JSON file database

## Tech Stack

**Frontend:**
- React 18 + Vite
- TailwindCSS
- Framer Motion (animations)
- Lucide React (icons)
- React Router DOM

**Backend:**
- Express.js
- File-based JSON database
- CORS enabled

## Project Structure

```
├── frontend/                 # React app
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components (Home, Discover, Matches)
│   │   ├── hooks/           # Custom hooks (useSwipe)
│   │   ├── services/        # API service
│   │   └── App.jsx
│   └── package.json
├── backend/                  # Express API
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── services/        # Business logic
│   │   ├── db/              # Database & seeding
│   │   ├── routes/          # API routes
│   │   └── tests/           # Vitest tests
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+

### Installation

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### Running Locally

**Terminal 1 - Backend (port 3001):**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend (port 5173):**
```bash
cd frontend
npm run dev
```

Open http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/feed` | Get profiles for swiping |
| POST | `/api/swipe` | Record a swipe (like/pass) |
| GET | `/api/matches` | Get user's matches |
| GET | `/health` | Health check |

### Swipe Request
```json
POST /api/swipe
{
  "profileId": 1,
  "action": "like"  // or "pass"
}
```

## Database

File-based JSON at `backend/coy_discover.json` with:
- 32 pre-seeded profiles
- Swipes & matches tracking
- Auto-persists on changes

## Testing

```bash
# Backend tests
cd backend
npm test
```

## License

MIT