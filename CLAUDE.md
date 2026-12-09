# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

EnglishPod: a React 19 + Vite + Tailwind 4 app for studying the 365 EnglishPod episodes (audio, interactive transcript, Vietnamese translations, spaced-repetition vocabulary), plus an optional Express/Prisma API in `server/` for Google sign-in and cross-device sync. UI copy is partly Vietnamese.

## Commands

Use Node 22 (Vite 7's dev server crashes on Node 20.9 with `crypto.hash is not a function`; the `scripts/verify_*.js` files import `.ts` directly and need Node's built-in type stripping, 22.18+).

Frontend (repo root; README uses pnpm, CI uses `npm ci` with `package-lock.json` — both lockfiles exist):

```bash
pnpm dev            # Vite on :5173 (falls through to :5174 if taken); proxies /api → localhost:3001
pnpm build          # tsc -b && vite build
pnpm typecheck
pnpm lint           # ESLint; ignores dist/ and server/
pnpm format         # Prettier, src/ only (scripts/ use their own 4-space style)
```

There is no test runner, by choice. Verification is done with standalone Node scripts and by driving the app in a browser:

```bash
node scripts/verify_srs_store.js     # one check; each verify_*.js prints problems and exits non-zero
for f in scripts/verify_*.js; do node "$f" || break; done
```

`verify_audio_sources.js` hits the network. Add new checks as another `scripts/verify_*.js` rather than introducing a test framework.

API (`server/`, its own pnpm package, needs PostgreSQL; full setup and deploy steps in `server/README.md`):

```bash
cd server && pnpm dev            # tsx watch on :3001, reads server/.env
pnpm typecheck | pnpm smoke      # smoke = end-to-end checks against the DB in .env
pnpm session -- you@example.com  # prints a console line that signs the dev app in without Google
pnpm prisma migrate dev
```

Set `VITE_GOOGLE_CLIENT_ID` in `.env.local` to enable sign-in; without it the app runs local-only.

## Architecture

### Frontend

- **Routing** is the URL hash (`useHashRoute`/`navigate` in `src/lib/hooks.ts`). `App.tsx` is the podcast view (episode list, `AudioPlayer`, `LessonSteps`, `Transcript`). Any `#vocab…` route renders `VocabApp` as a full-screen overlay *on top of* the podcast view, which stays mounted so the audio player keeps its place; `VocabApp.tsx` documents the sub-routes.
- **State** lives in `src/lib/srsStore.ts`: one localStorage-backed external store read via `useSrs()` (`useSyncExternalStore`) and changed only through its exported actions. It holds SRS cards, decks (one per episode), settings (incl. `lastEpisodeId`), daily counts, review logs, and per-episode lesson-loop progress (`preview → listen → review → relisten`). Every write stamps `updatedAt` and deletions leave tombstones — keep that invariant, sync depends on it. Scheduling math is pure in `src/lib/srs.ts`; quiz/game generation in `src/lib/quiz.ts`.
- **Sync** (`src/lib/sync.ts`): when signed in, pushes local changes to `POST /api/sync` with a cursor and applies what other devices changed. Merge is last-write-wins, except lesson progress merges per step by the later timestamp. The session is an HttpOnly cookie; `/api` is same-origin (Vite proxy in dev, `vercel.json` rewrite in prod), so there is no CORS or token handling in JS.
- **Transcripts** are archived archive.org HTML in `public/transcripts/`, fetched with SWR and injected as HTML. `Transcript.tsx` then decorates the DOM in passes: vocabulary words (`vocabulary.ts`), in-dialogue highlights (`highlightVocab.ts`), and per-line translate buttons (`lineTranslate.ts`). The line index used by the translation files is the position among `.dialogue-block .text` elements.
- **Audio** URLs come from `getAudioSources()` in `src/lib/audioSources.ts`: jsDelivr → raw.githubusercontent (both pinned to a commit of `linyuanzky/englishpod365`) → original archive.org mp3, tried in order by `AudioPlayer`. If you re-run `build_audio_sources.js` against a new ref, update `REF` there to match.
- React Compiler is enabled (babel plugin in `vite.config.ts`), so manual `useMemo`/`useCallback` is generally unnecessary. Imports between `src/lib` modules that Node scripts load use explicit `.ts` extensions — keep them.

### Static data pipeline (`scripts/`)

Hand-authored sources in `scripts/data/` are compiled into files the app fetches; never edit generated outputs by hand:

| Source (authored) | Builder | Output |
| --- | --- | --- |
| `scripts/data/vocab-vi/*.jsonl` (Vietnamese, keyed on word+definition), `vocab-ex/*.jsonl` (example sentences), `vocab-ipa-overrides.json`, `vocab-word-recovery.json` | `build_vocab.js` (`--episodes=1-50`, `--pending`) | `public/vocab/englishpod_NNNN.json` |
| `scripts/data/dialogue-vi/*.jsonl` | `build_dialogue.js` | `public/dialogue/englishpod_NNNN.json` |
| GitHub tree of the audio repo | `build_audio_sources.js [--ref=SHA]` | `audio_path` in `src/data/episodes.json` |

`extract_examples.js` / `extract_dialogue.js` draft new rows into the jsonl files and are safe to re-run (they keep authored rows). `scripts/lib/transcripts.js` is the shared parser for the transcript HTML. A vocab file is only written when every item in the episode is translated, so a missing file is a normal "not done yet" state the UI tolerates. The scripts import `src/lib/*.ts` so the app and the data share one normalization/matching rule.

### Server (`server/`)

Express 5 + Prisma 7 (PostgreSQL, client generated into `server/src/generated/prisma`) + zod. Routes: `routes/auth.ts` (Google ID-token sign-in, sessions) and `routes/sync.ts` → `sync/service.ts`. Request shapes are in `sync/schema.ts`, response shapes in `sync/wire.ts`; these must match what `src/lib/srsStore.ts` sends and applies. Every write takes a `rev` from a DB sequence, and `/sync` returns rows with `rev` above the device's cursor. Device timestamps are epoch-ms `BigInt`s. Deployed on Render (frontend on Vercel; a GitHub Pages workflow also exists).

### Design docs

Feature specs and implementation plans live in `docs/superpowers/specs/` and `docs/superpowers/plans/` (auth/sync, vocab games, vocab-in-context, lesson loop, audio source migration). Read the relevant spec before changing one of those areas.

## Tooling notes

- After React changes, `.agents/react-doctor` suggests: `npx -y react-doctor@latest . --verbose --diff`.
- Prettier: no semicolons, single quotes (incl. JSX), trailing commas, width 100.
