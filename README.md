# MedBoard

A healthcare management dashboard built with React, TypeScript, and Firebase.

**Live:** [healthcare-saas-kohl.vercel.app](https://healthcare-saas-kohl.vercel.app/)

## Features

- **Authentication** — Google sign-in and email/password login via Firebase Auth
- **Dashboard** — Summary cards with key metrics (total patients, appointments, recovery rate) and recent activity feed
- **Analytics** — Patient growth line chart and appointment trends bar chart powered by Recharts
- **Patient Management** — Browse patients in grid or list view with loading skeletons and empty states
- **Push Notifications** — Browser notification support with in-app toast fallbacks
- **Service Worker** — Registered for offline caching via `public/sw.js`
- **Protected Routes** — Unauthenticated users are redirected to the login page
- **Responsive Layout** — Collapsible sidebar with mobile-friendly navigation

## Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Framework    | React 19                            |
| Language     | TypeScript                          |
| Build Tool   | Vite                                |
| Routing      | React Router v7 (client-side SPA)   |
| Auth & Backend | Firebase Authentication           |
| Charts       | Recharts                            |
| Styling      | CSS Modules                         |
| Deployment   | Vercel                              |

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with Authentication enabled (Email/Password and Google providers)

### Setup

```bash
git clone https://github.com/<your-username>/Healthcare-Saas.git
cd Healthcare-Saas
npm install
```

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
```

### Development

```bash
npm run dev
```

Opens the app at `http://localhost:5173`.

### Build

```bash
npm run build
```

Output goes to `dist/`.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── app/                  # Router, layouts, providers, error boundary
├── components/           # Shared UI components (Button, Card, Input, etc.)
├── hooks/                # Custom hooks (useNotification, useToast)
├── modules/
│   ├── auth/             # Login page, AuthContext
│   ├── dashboard/        # Dashboard page
│   ├── analytics/        # Analytics page with charts
│   └── patients/         # Patients page, PatientContext, grid/list views
├── services/
│   ├── api/              # Data fetching (dashboard, patients)
│   └── firebase/         # Firebase config and auth helpers
├── styles/               # Global reset and design tokens
├── types/                # Shared TypeScript types
├── utils/                # Helpers (cn, format, validation)
└── workers/              # Service worker registration
```

## Deployment

Deployed on Vercel as a static SPA. The `vercel.json` rewrites all routes to `index.html` so client-side routing works on refresh/direct navigation.

If using Google sign-in, add your deployment domain to **Firebase Console > Authentication > Settings > Authorized domains**.

## Demo Credentials

If Google sign-in is unavailable, use:

| Email            | Password |
|------------------|----------|
| temp@gmail.com   | temp123  |
