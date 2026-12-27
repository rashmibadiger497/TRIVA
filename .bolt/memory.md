# Project memory

## Product intent & audience

- **TRIVA** — a maternal and child health platform built with Vite + React (TypeScript), Tailwind CSS, and Supabase as backend.
- Six core modules/features: Sakhi AI, Life-Sync Dashboard, Emergency Red Flags, Scheme Navigator, ASHA Command Center, Admin Analytics.
- Implied audiences: expecting mothers/families, ASHA/community health workers, and administrators.

## Brand personality & voice

- Production-grade, polished, non-generic output expected (authoritative quality bar lives in `.bolt/prompt`).
- Health-tech tone inferred: supportive and accessible (e.g., AI assistant "Sakhi", guidance-oriented feature naming).

## Visual design & UX direction

- Stack conventions: JSX/TSX, Tailwind CSS, lucide-react icons; no additional UI/icon/theme packages unless requested (per `.bolt/prompt`).
- README screenshots gallery: two-column layout showing the six main views, images expected in `docs/screenshots/` as `landing.png`, `dashboard.png`, `sakhi.png`, `asha.png`, `schemes.png`, `admin.png`.
- No project-specific palette, typography, or app layout patterns established yet.

## Decisions, constraints & rationale

- Target GitHub repo: `rashmibadiger497/TRIVA` (user-provided URL).
- Bolt cannot push directly from chat; syncing requires the user's GitHub login via the GitHub icon (top-right) → authorize StackBlitz → connect existing repo or create new one. After connecting, changes auto-sync.
- Existing `rashmibadiger497/TRIVA` may be empty; empty repos block direct Bolt sync — creating the repo via Bolt is the fallback.
- Reference: https://support.bolt.new/integrations/git
- README added at top level: modules, tech stack (React, TypeScript, Vite, Tailwind, Supabase), setup/commands, project structure; syncs with repo.
- README includes a "Contributors & Maintainers" section (above License) crediting **Rashmi Badiger** as creator and sole maintainer, linked to her GitHub profile.
- "Screenshots" section added to README after the features table; Bolt cannot capture screenshots (no browser tool), so user must add the image files themselves — gallery displays automatically once files exist.

## Open questions & assumptions

- Has the user completed GitHub authorization and connected/synced `rashmibadiger497/TRIVA`? Status unconfirmed.
- Whether the existing TRIVA repo is empty (blocks direct Bolt sync) — unknown.
- Repo visibility and branch strategy unknown.
- Whether deployment follows the GitHub sync.
- License choice for the README (currently written as MIT) unconfirmed.
- Screenshot images not yet provided — README gallery will show broken placeholders until user adds them; layout/columns preference unconfirmed.