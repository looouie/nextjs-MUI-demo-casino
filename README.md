# Next.js Demo Casino Application

## Overview

This is a demo online casino application built with Next.js 15 using the App Router.
It showcases a responsive UI, authentication flow, game navigation, and a mocked backend
implemented via Next.js API Routes.

The project is intended as a portfolio demonstration and does not involve any real
gambling or financial transactions.

---

## Features

- Responsive casino-style UI (desktop & mobile)
- Authentication flow (login / register)
- Lobby and game pages
- Mock payment page
- Server-side rendering (SSR)
- File-based mock backend using Next.js API Routes
- State management with Zustand
- Material UI (MUI) component library

---

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Material UI (MUI)
- Zustand (state management)
- Node.js
- Docker

---

## Project Structure

```txt
src/
├─ _i18/              # i18n translations
├─ app/               # App Router pages & layouts
│  ├─ api/            # Mock API routes
├─ components/        # Reusable UI components
├─ lib/               # Server-side helpers
├─ store/             # Zustand stores
├─ theme/             # Material UI theme
├─ types/             # Type definitions
mock/
├─ mock-player.json
├─ mock-game.json
```

## Mock Backend

This project does not connect to a real backend.
All server interactions are mocked using Next.js API Routes.

Data is stored in JSON files under the /mock directory.

Note: Mock data is file-based and resets when the app or Docker container restarts.

## Getting Started
### Run Locally (Development)

Clone the repository:

git clone [https://github.com/your-username/your-repo-name.git](https://github.com/looouie/nextjs-MUI-demo-casino)
```bash
cd next-js-demo-casino-louie
```

Install dependencies:
```bash
npm install
# or
yarn
# or
pnpm install
# or
bun install
```

Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open http://localhost:3000
 with your browser to see the demo.

## Server-Side Rendering & Standalone Build

This application uses Next.js Server-Side Rendering (SSR) via the App Router.

The production Docker build uses Next.js standalone output, which bundles the required
Node.js server and dependencies into a minimal production image while preserving full SSR
and API route functionality.

## Known Limitations

No real backend or database

Mock data is file-based and resets on restart

No real payment processing (demo only)

Not deployed to a hosting platform yet

## Future Improvements

Replace mock backend with a real API and database

Add real authentication (JWT / OAuth)

Persist user and game data

Add tests (unit & integration)

Deploy to a cloud platform

## Disclaimer

This project is for demonstration purposes only.
No real gambling or financial transactions are involved.
