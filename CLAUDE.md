# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run dev          # Vite dev server with HMR
npm run build        # type-check (vue-tsc) + production build, run in parallel
npm run build-only   # build without type-check
npm run type-check   # vue-tsc --build only
npm run test:unit    # Vitest (jsdom). Append a file path to run a single file,
                     #   or `npm run test:unit -- -t "name"` to filter by test name
npm run format       # Prettier over src/
```

There are currently no test files in `src/` — Vitest is wired up (jsdom environment, `e2e/**` excluded) but unused.

## Stack & conventions

- **Vue 3** (`<script setup lang="ts">` SFCs) + **Vite 8** + **vue-router 5**.
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin — there is no `tailwind.config.js`. All theme tokens (custom colors like `blue`, `navy`, `ink`, `surface`; fonts) are declared in the `@theme` block of [src/assets/main.css](src/assets/main.css). Dark mode is **class-based** (`@variant dark`), toggled by adding `.dark` to `<html>`.
- Import alias `@` → `src/` (configured in both [vite.config.ts](vite.config.ts) and tsconfig).
- TypeScript uses project references: [tsconfig.app.json](tsconfig.app.json) (app code), [tsconfig.node.json](tsconfig.node.json) (config files), [tsconfig.vitest.json](tsconfig.vitest.json) (tests).

## Architecture

Single-page portfolio with a small blog. Three routes in [src/router/index.ts](src/router/index.ts): `/` (HomeView), `/blog` (BlogView), `/blog/:slug` (BlogPostView, lazy-loaded). Router uses smooth-scroll-to-hash behavior for in-page anchor navigation.

- **[src/App.vue](src/App.vue)** — global shell: `Navbar` + `<RouterView>` wrapped in a `.grain-overlay`. Calls `useTheme().init()` on mount. Note several effects (`LoadingOverlay`, `PullCord`, `MagnifyingGlass`) are imported-but-commented-out; treat them as parked, not deleted.
- **[src/views/HomeView.vue](src/views/HomeView.vue)** — composes the landing page from `src/components/sections/*` (HeroSection, TechStack, ProjectsSection, ExperienceSection, ContactSection, PhotoBoothSection, Footer) in order. Sections are toggled by commenting them in/out here.
- **`src/components/`** is split into `layout/` (Navbar, Footer), `sections/` (page content blocks), and `ui/` (reusable interactive widgets / animations).
- **Blog content lives in code**: [src/data/posts.ts](src/data/posts.ts) exports a typed `Post[]` array where `content` is a raw HTML string rendered with the `.prose` styles defined in main.css. There is no CMS — to add a post, append to this array.

### Composables (global singleton state)

These define their `ref` at module scope (outside the exported function), so state is shared app-wide:

- **[src/composables/useTheme.ts](src/composables/useTheme.ts)** — dark mode; persists to `localStorage['pfl-theme']`, applies `.dark` on `<html>`.
- **[src/composables/useReveal.ts](src/composables/useReveal.ts)** — intro/reveal gate (defaults open on mobile `<768px`).

### Animation

Uses `@vueuse/motion` (registered globally as `MotionPlugin` in [src/main.ts](src/main.ts)), plus `gsap` and `animejs` available as dependencies. Static keyframes (`grain-shift`, `float`, `pulse-ring`, `blink`) and a custom `.cur` cursor live in main.css.

Tech-stack icons are SVGs in `public/img/`; referenced by absolute path (e.g. `/img/vuejs.svg`).
