# TRIVA — Maternal & Child Survival Network

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&logoWidth=15)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white&logoWidth=15)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&logoWidth=15)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white&logoWidth=15)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase&logoColor=white&logoWidth=15)
![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?logo=lucide&logoColor=white&logoWidth=15)

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Version](https://img.shields.io/badge/version-v0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-ff69b4)

[**Explore the live app**](https://triva-maternal-child-ttsq.bolt.host)

</div>

---

> **Every Mother. Every Child. Tracked. Protected. Empowered.**

TRIVA is a maternal and child health platform that combines AI-based symptom triage, predictive care timelines, government scheme guidance, and frontline health worker tools into a single web application. It is built for three audiences: **mothers and caregivers**, **ASHA/ANM health workers**, and **health administrators**.

## Features

| Module | What it does |
| --- | --- |
| **TRIVA Sakhi AI** | Multilingual AI health companion for symptom triage, scheme guidance, and emergency escalation. |
| **Life-Sync Dashboard** | A mother's dashboard that adapts to each pregnancy stage — preconception through under-5 care — with timelines and immunization tracking based on India's National Immunization Schedule. |
| **Emergency Red Flags** | Instant danger classification with one-tap emergency calls, nearest facility routing, and ASHA escalation. |
| **Scheme Navigator** | Walkthroughs for government welfare schemes (PMMVY, JSY, JSSK, POSHAN) with eligibility checks and document checklists. |
| **ASHA Command Center** | Jurisdiction-based mother registry with risk status lights, due lists, and household visit priority queues. |
| **Admin Analytics** | District-level ANC compliance, vaccine coverage heatmaps, scheme utilization, and ASHA performance metrics. |

## Screenshots

> **Preview of the main app views.** Images live in [`docs/screenshots/`](docs/screenshots/).

| Landing Page | Life-Sync Dashboard |
| --- | --- |
| ![Landing Page](docs/screenshots/landing.png) | ![Mother Dashboard](docs/screenshots/dashboard.png) |

| Sakhi AI Chat | ASHA Command Center |
| --- | --- |
| ![Sakhi AI Chat](docs/screenshots/sakhi.png) | ![ASHA Portal](docs/screenshots/asha.png) |

| Scheme Navigator | Admin Analytics |
| --- | --- |
| ![Schemes](docs/screenshots/schemes.png) | ![Admin Analytics](docs/screenshots/admin.png) |

## Tech Stack

- [React](https://react.dev/) 18 with TypeScript
- [Vite](https://vitejs.dev/) for build tooling and the dev server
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

## Roadmap

- [ ] Live data persistence for all modules (beyond the core schema)
- [ ] Expanded multilingual support for Sakhi AI
- [ ] SMS/IVR escalation channel for low-connectivity areas
- [ ] Real-time district heatmaps from live field data

## Contributors & Maintainers

- **[Rashmi Badiger](https://github.com/rashmibadiger497)** — Creator and sole maintainer. Designed and built TRIVA end to end.

## License

This project is licensed under the MIT License.

---

<div align="center">

Made with care for every mother and child

</div>
