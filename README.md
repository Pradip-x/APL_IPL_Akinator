# IPL Oracle

IPL Oracle is a production-grade IPL player akinator that guesses a player from a curated top-100 pool using a probabilistic reasoning engine, entropy-based question selection, soft evidence updates, and a Gemini-backed conversational layer.

## Stack

- Frontend: Vite, React, TypeScript, TailwindCSS, Framer Motion, Zustand
- Backend: Vercel `api/` handlers using Next.js API route signatures and TypeScript
- Database: Supabase PostgreSQL
- AI layer: Gemini API for phrasing and explanation only
- Deployment: Vercel

## Architecture

- `src/data`: curated player corpus and structured question bank
- `src/engine`: entropy scoring, probability updates, ranking, finalization
- `src/server/repositories`: persistence boundary with Supabase and in-memory fallback
- `src/server/services`: session orchestration, analytics, Gemini phrasing
- `api/`: serverless route handlers
- `src/components`, `src/pages`, `src/store`, `src/hooks`: Vite frontend

The reasoning layer owns:

- priors
- posteriors
- entropy calculations
- question selection
- confidence thresholds
- top-candidate ranking
- feedback analytics

Gemini only owns:

- question narration
- final reveal phrasing
- explanation tone

## Dataset

- 100 IPL players from the 2008-2026 window
- 100 structured questions
- raw player data in [src/data/players.json](src/data/players.json)
- derived player model in [src/data/playerLoader.ts](src/data/playerLoader.ts)

## Environment

`.env` and `.env.example` already exist with the required placeholders:

```bash
GEMINI_API_KEY=
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

If Gemini or Supabase are not configured, the app still runs with deterministic narration and in-memory persistence.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Verification

```bash
npm run lint
npm run test
```

## Supabase

Apply the schema:

```bash
supabase db push
```

The app automatically seeds `players` and `questions` from the local corpus on first API use.

## Deployment

Deploy the repository to Vercel as a Vite project.

- The frontend builds from `dist`
- The `api/` directory deploys as serverless functions
- Supabase stores sessions, answers, predictions, feedback, and analytics

## API Surface

- `POST /api/session/start`
- `GET /api/session/next-question`
- `POST /api/session/answer`
- `POST /api/session/update-probabilities`
- `GET /api/session/candidates`
- `GET /api/session/final-guess`
- `POST /api/feedback/submit`
- `GET /api/analytics`

## Notes

- The engine uses soft evidence, so candidates decay instead of being hard-removed too early.
- Question selection is scored across all unused questions every turn.
- Session seed jitter and exposure penalties reduce identical opening sequences across sessions.
