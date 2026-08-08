# Forge

**Your next job starts smaller than a job.**

link:
 http://10.255.255.254:3000

 
A dating-app-style product for displaced San Francisco workers. Forge translates
experience people already have into project-ready skills, matches them with
small pieces of real project work, and turns finished work into visible proof
that unlocks bigger engagements.

The loop: **past experience → translated skills → relevant micro-task →
completion → reputation → larger task → job opportunity.**

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
```

No API keys, no database, no external services required. The demo runs entirely
on seeded data.

## The demo path

1. `/` — landing
2. **Find my next rep** → `/onboarding` — pick a sector, then pick what you
   actually handled (try *Food & hospitality*, then schedules / training /
   customer issues / rushes / inventory)
3. `/translate` — "You said → Forge sees → You're ready for"
4. `/deck` — swipe deck. Right-swipe **Review AI-generated support responses**
5. `/reps` — the owner accepts, then **Start rep** → do the actual review →
   **Submit rep**
6. Badge earned, `1 / 3 Micro tasks toward Short projects`
7. `/profile` → **Skip ahead a few weeks** (demo control) → Short projects
   unlock, then Sprint invite appears
8. `/projects/p-localloop` — the owner-side Kanban, where a picked worker shows
   up as *Claimed by Maya · 2h ago*

`/profile` → **Reset demo** puts everything back.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript | Single deployable, server + client in one repo |
| Styling | Tailwind v4 (`@theme` in `src/app/globals.css`) | Design tokens live in one file |
| Motion | `motion` (Framer Motion) | Swipe, badge, unlock, board moves |
| State | `zustand` + `persist` → localStorage | Demo survives refresh with zero infrastructure |
| Data | Typed seed modules in `src/lib/seed/` | Deterministic, inspectable, always available |
| AI | `@anthropic-ai/sdk`, optional | Deterministic mapping is the default path |

**Demo reliability was the deciding constraint.** Nothing in the P0 flow can
fail because a network call failed or a key was missing.

## Layout

```
src/
  app/
    page.tsx                 landing
    onboarding/              experience selection (2 steps)
    translate/               skill-translation reveal
    deck/                    swipe deck + locked tiers
    reps/                    my reps, rep runner, completion
    profile/                 reputation, badges, demo controls
    projects/                project list
    projects/[id]/           project mission + Kanban
    api/translate/route.ts   validates input, calls the translation service
  components/
    deck/  kanban/  onboarding/  profile/  reps/  ui/
  lib/
    ai/         translate.ts (service) · skill-map.ts · provider.ts (optional LLM)
    seed/       users · projects · tasks · badges · experiences · claims · clock
    matching.ts scoring + the "why you're a fit" copy
    reputation.ts counts, tier unlocks, badge rules
    store.ts    persisted client state
    types.ts    domain model
```

## Skill translation

`translateExperienceToSkills(input, enrich?)` in `src/lib/ai/translate.ts` is the
single entry point.

- The **deterministic path** (`SKILL_MAP` in `src/lib/ai/skill-map.ts`) is the
  default, not a fallback. It maps each selected responsibility to named skills
  and categories.
- If `ANTHROPIC_API_KEY` is set, `getEnricher()` adds an LLM-written summary and
  may reorder the recommended categories. It runs through `mergeTranslation()`,
  which rejects anything outside the known category vocabulary — **model output
  never reaches state unvalidated**, and never replaces the skill names that
  matching depends on.
- If the API call fails, the route still returns the deterministic result. If
  the whole route is unreachable, the client computes it locally.

## Matching

`scoreTask()` in `src/lib/matching.ts`: skill overlap + recommended-category
overlap + categories already proven, plus a nudge toward Micro tasks for new
workers. Deliberately transparent — the per-skill **"Why you're a fit"** sentence
matters more than the number, and no score is ever shown to the user.

## Data model

`src/lib/types.ts` mirrors the tables we'd create in Postgres: `users`,
`experiences`, `translated_skills`, `projects`, `tasks`, `applications`,
`badges`, `user_badges`. Ids are strings, timestamps are ISO strings, and
loose fields (`skills`, `selected_responsibilities`) are arrays that map onto
`jsonb`. Swapping the seed modules for Supabase queries is a change to
`src/lib/seed/` and `src/lib/store.ts`, not to the components.

## Not built yet

**P1** — owner task creation UI, real auth, server persistence.
**P2** — realtime, notifications, messaging, search, payments.

Tier rules are intentionally simple: 3 Micro unlocks Short, 2 Short unlocks
Sprint (`src/lib/reputation.ts`).

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
