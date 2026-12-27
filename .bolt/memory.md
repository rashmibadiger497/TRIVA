# Project memory

## Product intent & audience

- **TRIVA** — a maternal and child health platform built with Vite + React (TypeScript), Tailwind CSS, and Supabase as backend.
- Six core modules/features: Sakhi AI, Life-Sync Dashboard, Emergency Red Flags, Scheme Navigator, ASHA Command Center, Admin Analytics.
- Implied audiences: expecting mothers/families, ASHA/community health workers, and administrators.

## Brand personality & voice

- Production-grade, polished, non-generic output expected (authoritative quality bar lives in `.bolt/prompt`).
- Health-tech tone inferred: supportive and accessible (e.g., AI assistant "Sakhi", guidance-oriented feature naming).

## Visual design & UX direction

- Stack conventions: JSX/TSX, Tailwind CSS, lucide-react icons; avoid additional UI/icon/theme packages unless needed (per `.bolt/prompt` — reflected only in tooling choices).
- No project-specific palette, typography, or layout patterns established yet.

## Decisions, constraints & rationale

- Target GitHub repo: `rashmibadiger497/TRIVA` (user-provided URL).
- Bolt cannot push directly from chat; syncing requires the user's GitHub login via the GitHub icon (top-right) → authorize StackBlitz → connect existing repo or create new one. After connecting, changes auto-sync.
- Existing `rashmibadiger497/TRIVA` may be empty; empty repos block direct Bolt sync — creating the repo via Bolt is the fallback.
- Reference: https://support.bolt.new/integrations/git
- Added a top-level `README.md` describing TRIVA's modules, tech stack (React, TypeScript, Vite, Tailwind, Supabase), setup/commands, and project structure; README will sync with the repo.

## Open questions & assumptions

- Has the user completed GitHub authorization and connected/synced `rashmibadiger497/TRIVA`? Status unconfirmed.
- Whether the existing TRIVA repo is empty (blocks direct Bolt sync) — unknown.
- Repo visibility and branch strategy unknown.
- Whether deployment follows the GitHub sync.
- License choice for the README (currently written as MIT) and whether the repo URL should stay in it — unconfirmed.