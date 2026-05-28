# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

GenC Dossier Generator — a MERN app where authenticated trainees fill a multi-step builder, then export a resume (LaTeX → PDF, with HTML/Puppeteer fallback) and a public shareable web portfolio at `/p/{shareId}`.

The repository is split into two independent npm projects: [backend/](backend/) (Express + MongoDB) and [frontend/](frontend/) (Vite + React). The root [package.json](package.json) is unused scaffolding — do not add scripts there. There is no test suite and no lint configuration.

## Common commands

Backend ([backend/](backend/)):
- `npm install`
- `npm run dev` — starts on `:5000` with `node --watch`
- `npm start` — production start

Frontend ([frontend/](frontend/)):
- `npm install`
- `npm run dev` — Vite dev server on `:3000`, proxies `/api` → `http://localhost:5000` (see [frontend/vite.config.js](frontend/vite.config.js))
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the build

Env setup: copy root [.env.example](.env.example) to `backend/.env`. Required: `MONGODB_URI`, `JWT_SECRET`. Photo upload also requires `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (see [PHOTO_UPLOAD_SETUP.md](PHOTO_UPLOAD_SETUP.md)). The frontend has no `.env` — it relies on the Vite proxy in dev.

## Architecture

### Single-dossier-per-user model

Despite the REST shape of [backend/src/routes/dossier.js](backend/src/routes/dossier.js) (`POST /api/dossiers`, `GET /api/dossiers/:id`, etc.), each authenticated user has at most one dossier. `POST /api/dossiers` **upserts** by `userId`, and the frontend uses `GET /api/dossiers/latest` ([backend/src/routes/dossier.js:39](backend/src/routes/dossier.js#L39)) to fetch it. When changing builder save logic, preserve this upsert behavior — the UI in [Builder.jsx](frontend/src/pages/Builder.jsx) assumes one dossier and tracks `savedId` after the first save.

The `shareId` is a `nanoid(10)` set on the Mongoose model ([backend/src/models/Dossier.js:54](backend/src/models/Dossier.js#L54)) and is the only public identifier — share/export-by-share routes do not require auth.

### Auth

JWT-based, 7-day tokens, signed in [backend/src/routes/auth.js](backend/src/routes/auth.js) and verified in [backend/src/middleware/auth.js](backend/src/middleware/auth.js). Both files have a hardcoded fallback `'genc-dossier-secret-change-in-production'` for `JWT_SECRET` — keep them in sync if changed. Frontend stores the token in `localStorage` under `genc_dossier_token` and exposes `getStoredToken()` from [AuthContext.jsx](frontend/src/context/AuthContext.jsx) for use by [api/client.js](frontend/src/api/client.js) (the api module imports from the context module just for that helper — circular-feeling but intentional).

### PDF export — two-path fallback

[backend/src/routes/export.js](backend/src/routes/export.js) tries [services/latexToPdf.js](backend/src/services/latexToPdf.js) (shells out to `pdflatex` twice for refs) and falls back to [services/pdfGenerator.js](backend/src/services/pdfGenerator.js) (Puppeteer → HTML → PDF) on any error. The LaTeX path requires `pdflatex` on the system PATH (TeX Live / MiKTeX); without it every export silently goes through Puppeteer. When adding a new resume template you must add **both** a `.tex` file in [backend/src/templates/latex/](backend/src/templates/latex/) and a corresponding HTML branch in [services/resumeTemplates.js](backend/src/services/resumeTemplates.js), or downloads will produce different output depending on whether LaTeX is installed.

LaTeX templates use `<<placeholder>>` tokens that [services/latexGenerator.js](backend/src/services/latexGenerator.js) substitutes via `renderLatex()`. All user-supplied strings must flow through `escapeLatex()` in that file — don't interpolate raw user input into the template string.

### Builder flow

[Builder.jsx](frontend/src/pages/Builder.jsx) is a single page with a `STEPS` array driving routing (`/build/:stepId`) and rendering the matching component from [components/builder/](frontend/src/components/builder/). It auto-loads the latest dossier on mount, mirrors edits into localStorage (`genc_dossier_profile_<email>`) for instant draft restore, and re-saves to the API on each "Save & Continue" via the upsert. Validation is centralised in `computeStepErrors`; per-step errors are passed down as `validationErrors` and cleared by step namespace on navigation.

The frontend `data` shape and the Mongoose `Dossier` schema must stay aligned — note the legacy `capstoneProject` field that's read alongside `projects` in [latexGenerator.js:131](backend/src/services/latexGenerator.js#L131) and [resumeTemplates.js:25](backend/src/services/resumeTemplates.js#L25). Don't remove it without migrating both render paths.

### Templates

Two template registries served by [backend/src/routes/templates.js](backend/src/routes/templates.js):
- `resume` (classic/modern/executive) — maps to `.tex` files
- `web` (minimal/card/creative/developerDark) — maps to React components in [components/portfolio/](frontend/src/components/portfolio/). Note `developerDark` is exposed in the API as "Creative Pro"; the slug mapping for share URLs lives in `getTemplateSlug` in [Builder.jsx:85](frontend/src/pages/Builder.jsx#L85).

### Photo upload

[backend/src/routes/upload.js](backend/src/routes/upload.js) accepts a multer in-memory file (5MB, images only), uploads to Cloudinary, and writes `profile.photoUrl` on the user's dossier. It **auto-creates a dossier if one doesn't exist** for the user — calling photo upload before first builder save is supported. The old `POST` handler is kept commented out as reference; don't restore it.
