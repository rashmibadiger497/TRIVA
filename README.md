# TRIVA — Maternal & Child Survival Network

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Version](https://img.shields.io/badge/version-v0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

**Live app:** [https://triva-maternal-child-ttsq.bolt.host](https://triva-maternal-child-ttsq.bolt.host)

TRIVA is a maternal and child health platform that combines AI-based symptom triage, predictive care timelines, government scheme guidance, and frontline health worker tools into a single web application. It is built for three audiences: mothers and caregivers, ASHA/ANM health workers, and health administrators.

## Features

- **TRIVA Sakhi AI** — a multilingual AI health companion for symptom triage, scheme guidance, and emergency escalation.
- **Life-Sync Dashboard** — a mother's dashboard that adapts to each pregnancy stage, from preconception through under-5 child care, with pregnancy timelines and immunization tracking based on India's National Immunization Schedule.
- **Emergency Red Flags** — instant danger classification with one-tap emergency calls, nearest facility routing, and ASHA escalation.
- **Scheme Navigator** — walkthroughs for government welfare schemes (PMMVY, JSY, JSSK, POSHAN) with eligibility checks and document checklists.
- **ASHA Command Center** — jurisdiction-based mother registry with risk status lights, due lists, and household visit priority queues.
- **Admin Analytics** — district-level ANC compliance, vaccine coverage heatmaps, scheme utilization, and ASHA performance metrics.

## Tech Stack

- [React](https://react.dev/) 18 with TypeScript
- [Vite](https://vitejs.dev/) for the build tooling and dev server
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide React](https://lucide.dev/) for icons
- [Supabase](https://supabase.com/) for data persistence

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/rashmibadiger497/TRIVA.git
cd TRIVA

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

## Project Structure

```
├── public/               # Static assets (icon, manifest, service worker)
├── src/
│   ├── components/       # Shared UI components (Navbar)
│   ├── lib/              # Data, helpers, and clients (types, mock data, timeline logic, Supabase client)
│   ├── pages/            # Application pages
│   │   ├── LandingPage.tsx
│   │   ├── MotherDashboard.tsx
│   │   ├── SakhiChat.tsx
│   │   ├── ASHAPortal.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── SchemesPage.tsx
│   │   └── EmergencyCards.tsx
│   ├── App.tsx           # Page routing and layout
│   └── main.tsx          # Entry point
├── supabase/migrations/  # Database schema migrations
└── ...
```

## Contributors & Maintainers

- **[Rashmi Badiger](https://github.com/rashmibadiger497)** — Creator and sole maintainer. Designed and built TRIVA end to end.

## License

This project is licensed under the MIT License.
