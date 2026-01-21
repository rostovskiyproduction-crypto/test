Server for Clicker Game (PostgreSQL)

Setup (local):

1. Install deps:

   cd server && npm install

2. Provide `DATABASE_URL` in environment (example):

   export DATABASE_URL=postgres://user:password@localhost:5432/clicker

3. Start server:

   npm start

The server exposes:
- POST /api/score {player, score}
- GET /api/leaderboard?limit=20

It will also serve the frontend from `../dist/` if present.
