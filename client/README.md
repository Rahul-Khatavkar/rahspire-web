# Rahspire

**Create Better Content. Faster.**

Rahspire is a premium, mobile-first web application offering five focused
AI-assisted content generation tools for creators: an AI Caption Generator,
Hook Generator, YouTube Title Generator, Thumbnail Title Generator, and
YouTube Description Generator.

This repository is a **project bootstrap**. It establishes the approved
architecture, folder structure, routing, layout, and shared component
scaffolding — it intentionally does **not** yet implement any tool's real
UI, generation logic, or business logic. See `/docs` references below for
the specifications this bootstrap was built from.

## Source documents

This project was scaffolded directly from three approved specifications:

1. **Product Requirements Document (PRD)** — defines the five Version 1
   tools, target audience, and functional requirements.
2. **Design System & UI/UX Specification** — defines the dark-first,
   minimal, premium visual language and interaction principles.
3. **Technical Architecture Specification** — defines the layered
   architecture (Presentation / Application-State / Service / Generation)
   and the "one pattern, five configurations" principle this codebase
   is structured around.

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

## Available scripts

| Script                | Purpose                                             |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Start the local development server                  |
| `npm run build`        | Type-check and build a production bundle            |
| `npm run preview`      | Preview the production build locally                |
| `npm run lint`         | Run ESLint across the project                        |
| `npm run lint:fix`     | Run ESLint and auto-fix what it can                  |
| `npm run format`       | Format the codebase with Prettier                    |
| `npm run format:check` | Check formatting without writing changes             |
| `npm run typecheck`    | Run the TypeScript compiler in check-only mode       |

## Project structure

See the accompanying handoff explanation for the full annotated folder
tree and the rationale behind each folder. In short:

```
src/
  app/          Shell-level composition: layouts and the router
  pages/        One page per route; tool pages are thin configurations
  components/   Reusable UI: primitives (ui/), layout chrome (layout/),
                and the shared tool pattern (tool/)
  services/     The AI Service Layer boundary (contract only, no
                generation implementation yet)
  hooks/        Shared stateful logic reused across tools
  constants/    Single source of truth for routes, tool metadata, and
                app-wide values
  utils/        Small, framework-agnostic helper functions
  types/        Shared TypeScript types
  styles/       Global stylesheet and Tailwind entry point
  assets/       Fonts and images
```

## What's intentionally not here yet

- Real input/output UI for any of the five tools
- Any AI generation implementation
- Any business logic beyond structural placeholders
- User accounts, persistence, or analytics wiring

These are out of scope for project bootstrap and are expected to be built
on top of the structure established here.
