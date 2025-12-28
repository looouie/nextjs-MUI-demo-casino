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
