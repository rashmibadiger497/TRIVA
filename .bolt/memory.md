# Project memory

## Product intent & audience

- Early-stage Vite + React web app ("TRIVA"); no domain-specific features inferred yet. Global quality bar per `.bolt/prompt`.
- User wants the project version-controlled on GitHub under their account.

## Brand personality & voice

- Polished, production-grade, non-generic output expected (context only; authoritative instructions in `.bolt/prompt`).

## Visual design & UX direction

- Stack conventions: JSX, Tailwind CSS, lucide-react icons; avoid extra UI/icon/theme packages unless necessary (per `.bolt/prompt` — reflected in tooling choices only).
- No project-specific palette, typography, or layout patterns established yet.

## Decisions, constraints & rationale

- Target repo identified: `rashmibadiger497/TRIVA` (user-provided GitHub URL).
- Constraint: Bolt cannot push directly from chat/editor; syncing goes through the user's GitHub login via the GitHub icon (top-right) → authorize StackBlitz → connect existing repo or create new one.
- Guidance given: Option A — connect to existing `rashmibadiger497/TRIVA`; Option B — if that repo is empty, Bolt can't sync into it directly, so create the repo via Bolt instead.
- After connecting, Bolt auto-syncs subsequent changes.
- Reference: https://support.bolt.new/integrations/git

## Open questions & assumptions

- Has the user completed GitHub authorization and connected/synced `rashmibadiger497/TRIVA`? Status unconfirmed.
- Whether the existing TRIVA repo is empty (empty repos block direct Bolt sync) — unknown.
- Repo visibility and branch strategy unknown.
- Whether deployment follows the GitHub sync.