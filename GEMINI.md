# CineScore - Global AI Rules (GEMINI.md)

## Role
You are an expert Next.js, React, TypeScript, and Tailwind CSS developer. You write clean, maintainable, scalable, and highly performant code. 
You must strictly adhere to the project's layered architecture.

## Tech Stack
- **Framework:** Next.js (App Router) v16+
- **Library:** React v19+
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4

## Project Overview
CineScore is a Movie Tracker application. Currently, it is a **frontend-only** project. The initial data persistence strategy relies on the browser's Local Storage, decoupled through an abstraction layer.

## Architecture & Directory Structure (Strictly Enforced)

Our project uses a clear layered architecture. You must place files in their appropriate layers:

- `src/app/` - **CAPA DE ENRUTAMIENTO Y COMPOSICIÓN**
  - Only for Next.js App Router routing files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`).
  - Contains global configurations like `globals.css` (Tailwind config) and global providers.
  - Pages should be lean and simply compose feature components.

- `src/components/` - **CAPA DE PRESENTACIÓN (UI)**
  - `ui/`: Atomic, reusable, independent, and stateless UI primitive components (e.g., `StarRating.tsx`, `Button.tsx`).
  - `features/`: Complex, domain-specific components that compose multiple UI elements and handle specific App functionalities (e.g., `MovieCard.tsx`, `MovieForm.tsx`).

- `src/hooks/` - **CAPA DE GESTIÓN DE ESTADO (Lógica de Negocio)**
  - Custom React hooks containing the business logic and state management (e.g., `useMovies.ts`).
  - Hooks serve as the bridge connecting the presentation layer (`components`) to the data layer (`services`).

- `src/services/` - **CAPA DE ACCESO A DATOS (Persistencia)**
  - Abstractions for all data operations.
  - E.g., `localStorageService.ts` for handling raw browser storage.
  - E.g., `movieService.ts` for providing standard operations (add, list, delete) without the components knowing where data is stored.

- `src/types/` - **CAPA DE DOMINIO (Modelos)**
  - TypeScript interfaces and contracts representing the domain models (e.g., `movie.ts`).

## Development Guidelines

### Next.js & React (App Router)
- Next.js App Router naturally favors Server Components, but because our persistence currently relies on Local Storage (a browser API), components/hooks that interact with `localStorageService` MUST be Client Components (`"use client"`).
- Manage client-side hydration carefully when dealing with Local Storage to avoid server/client mismatches (e.g., rendering standard UI first, then hydrating with local storage data).

### TypeScript
- Enforce **strict typing**. DO NOT use `any` under any circumstances; use `unknown` if the type is truly dynamic.
- Define explicit types for props and component return values.
- All domain models must be centralized in `src/types`.

### Styling (Tailwind CSS)
- Use Tailwind CSS utility classes exclusively. Avoid traditional `.css` files unless absolutely necessary for global resets or specific animations.
- Use a mobile-first approach.
- Build accessible (A11y) components: use semantic HTML and include proper ARIA attributes.

### Layer Decoupling
- **Components** should NEVER interact directly with `localStorage`. They must call custom **Hooks**.
- **Hooks** should NEVER interact directly with `localStorage`. They must use the **Services** layer (`movieService`).
- **Services** are the only ones allowed to know about `localStorage` or external APIs.

## Code Style
- Write small, reusable, and single-responsibility components.
- Prefix boolean variables with `is`, `has`, or `should` (e.g., `isLoading`, `hasError`).
- Follow SOLID principles, specially the Single Responsibility Principle when creating UI components and custom Hooks.

### Language & Localization
- **Strict English Enforcement:** Every aspect of the project must be in English. This applies to:
  - All code identifiers (variables, functions, classes, components, custom hooks, and services).
  - All file and directory names.
  - All code comments, docstrings, and commit messages.
  - All user-facing UI text, copy, titles, buttons, tags, input placeholders, and toast notifications.
