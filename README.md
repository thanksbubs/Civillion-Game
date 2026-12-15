# Civillion

**Name the rarest right answer.** A daily "Name a ___" challenge for civil engineers: students studying for the FE Civil exam, and practicing EITs, PEs and contractors who want a five-minute daily game.

Seven prompts, 25 seconds each. Any valid answer scores, and rarer answers score more:
Engineering Student 10 · Overdesigned 15 · Engineer in Training 30 · Mid-Level Engineer 60 · Professional Engineer 85 · Principal Engineer 100.
Every point adds 4 ft to your tower, which climbs past real landmarks.

Modes: a numbered **Daily** (server-scored, one attempt, leaderboards and private groups), **Practice** by topic (works offline), **FE Exam** mode weighted to the NCEES FE Civil spec with a weak-areas report, and **Hard Hat Party**, last engineer standing, on one screen or online with a 4-letter room code. Play as a guest; sign in (email link, password or Google) to keep streaks across devices.

> Status: in development (final polish next). Deploying: see **[DEPLOY.md](DEPLOY.md)**.

## Quick start
```bash
npm install
npm run dev
```

Without Supabase variables the app runs fully offline (daily unranked). To run against a backend, copy `.env.example` to `.env.local` and fill it in.

See `CLAUDE.md` for the project conventions, content rules and answer-matching rules.
