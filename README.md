# PrintFlow

Production-ready print ordering app: customize items (flex, posters, ID cards, visiting cards, brochures), cart, and place orders with a Node + SQLite backend.

## Quick start

```bash
# Install root + backend deps (first time)
npm install
cd backend && npm install && cd ..

# Run frontend + backend together
npm start
```

Open **http://localhost:5173**. Backend runs at **http://localhost:3001**.

## Project structure

```
├── backend/                 # Node + Express API
│   ├── config.js            # Env (PORT, CORS, DB path)
│   ├── db.js                # SQLite init, schema, orders CRUD
│   ├── middleware/          # Validation, error handler
│   ├── server.js            # App entry, routes
│   ├── data/                # SQLite DB (gitignored)
│   └── .env.example
├── src/
│   ├── api/                 # Backend client
│   ├── config/              # API base URL
│   ├── context/             # App state (cart, order, categories)
│   ├── components/          # UI components
│   ├── views/               # Customize, Cart, NotFound
│   ├── App.jsx
│   └── main.jsx
├── .env.example              # VITE_API_URL
└── package.json
```

## Environment

**Frontend** (root):

- `VITE_API_URL` — Backend API URL (default: `http://localhost:3001`). Set in production to your API URL.

If you plan to use Supabase for auth, storage, and realtime features, add the following env vars to `.env`:

- `VITE_SUPABASE_URL` — Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Your Supabase anon/public key

Copy `.env.example` to `.env` and adjust.

**Backend** (`backend/`):

- `NODE_ENV` — `development` | `production`
- `PORT` — Server port (default: 3001)
- `CORS_ORIGIN` — Allowed frontend origin (default: `http://localhost:5173`)
- `DATABASE_PATH` — Path to SQLite file (default: `./data/printflow.db`)

Copy `backend/.env.example` to `backend/.env` and adjust.

## Scripts

| Command           | Description                    |
|-------------------|--------------------------------|
| `npm start`       | Frontend + backend (one command) |
| `npm run dev`     | Frontend only                  |
| `npm run dev:backend` | Backend only               |
| `npm run build`   | Build frontend for production  |

## Production

1. **Backend**: Set `NODE_ENV=production`, `CORS_ORIGIN` to your frontend URL, and optionally `DATABASE_PATH`. Run with `node server.js` or a process manager (PM2, systemd).
2. **Frontend**: Set `VITE_API_URL` to your backend URL, run `npm run build`, then serve the `dist/` folder (Nginx, Vercel, Netlify, etc.). Ensure SPA fallback: unknown routes serve `index.html`.
3. **Database**: SQLite file is created under `backend/data/`. Back it up for persistence.

## Tech stack

- **Frontend**: React 19, Vite, React Router, react-hot-toast
- **Backend**: Express, CORS, better-sqlite3, dotenv
- **Features**: Env-based config, request validation, structured errors, ErrorBoundary, 404 page, toasts, URL routing
