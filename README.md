# BMSCE Academic AI – Frontend

React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide + React Router. All data is mocked.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Demo logins (any password)
`student@bmsce.ac.in` · `faculty@bmsce.ac.in` · `admin@bmsce.ac.in`

## Structure
- `src/data/mock.ts` – all mock users, subjects, documents, chat replies (one place to replace)
- `src/services/api.ts` – API layer; each method notes the future Express endpoint
- `src/context/AppContext.tsx` – mock auth + light/dark theme
- `src/components/layout|ui` – shell, logo, breadcrumbs, skeletons, toasts
- `src/pages` – Landing, Login, Dashboard (student/faculty), Semester, SubjectPage (hub + PDF preview), Assistant (chat with sources), Admin (stats, table, upload)

## Connecting a backend
Swap the bodies of `api.*` for `fetch` calls (`/api/auth/login`, `/api/subjects/:semesterId`, `/api/documents`, `/api/chat`). Components already consume only `api`.

## Added in v2
Three.js hero (lazy-loaded, desktop only, skipped for reduced-motion), GSAP hero reveal, Ctrl+K command palette, notifications panel, responsive sidebar and mobile drawer, document viewer page (`/document/:id`), edit document metadata and manage users (admin), separate faculty dashboard (`/faculty`).
