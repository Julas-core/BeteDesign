# Bete Design Room Redesign

This repository starts the room redesign MVP described by the uploaded proposal, but updates the product scope around AI-assisted interior redesign instead of poster and thumbnail generation.

## What This Starter Includes

- `apps/web`: Next.js frontend scaffold for upload, style selection, preview, compare, and export planning
- `apps/api`: Express API scaffold for uploads, style metadata, room analysis, and redesign requests
- `packages/shared`: shared TypeScript contracts for frontend and backend
- `docs`: product brief, requirements, architecture, and roadmap adapted from the PDF plus your added FR/NFR set

## Revised MVP Scope

The original PDF outlined a general AI design platform. This starter keeps its delivery approach and stack shape, then narrows the first product release to:

- room image upload
- lightweight scene understanding
- style-guided redesign generation
- before/after preview
- PNG export first, PDF export second

## Proposed Stack

- Frontend: Next.js + TypeScript
- Backend: Node.js + Express + TypeScript
- AI layer: provider-agnostic service wrapper for room analysis and redesign generation
- Data layer: PostgreSQL-ready schema planning
- Storage: object storage ready upload pipeline

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
copy .env.example .env
copy apps\\api\\.env.example apps\\api\\.env
copy apps\\web\\.env.local.example apps\\web\\.env.local
```

3. Start the API and web apps in separate terminals, or wire up the root workspace scripts once dependencies are installed:

```bash
npm run dev:api
npm run dev:web
```

## Key Docs

- [Product brief](docs/product-brief.md)
- [Requirements](docs/requirements.md)
- [Architecture](docs/architecture.md)
- [Roadmap](docs/roadmap.md)
- [Setup](docs/setup.md)

## Current Status

This is a starter scaffold, not a finished production build. The upload and redesign flows are wired as project foundations so we can move into real AI integration, persistent storage, auth, and export services next.
