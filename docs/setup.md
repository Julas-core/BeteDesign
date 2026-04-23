# Setup

## Day 2 Deliverables

The repository now includes the Week 1 Day 2 foundation work from the roadmap:

- workspace-level TypeScript path mapping for shared package imports
- root TypeScript project references for editor and build coordination
- shared constants and contracts for uploads, styles, and exports
- package-specific environment templates for the API and web apps
- centralized environment loaders for consistent defaults

## Environment Files

### Root

The root `.env.example` is a convenience template for local development and documentation.

### API

Copy `apps/api/.env.example` to `apps/api/.env`.

Variables:

- `API_PORT`: local API port
- `OPENAI_API_KEY`: AI provider key for later integration
- `DATABASE_URL`: database connection string
- `REDIS_URL`: optional cache connection
- `STORAGE_BUCKET`: object storage bucket or container name
- `MAX_UPLOAD_MB`: upload size limit used by the API

### Web

Copy `apps/web/.env.local.example` to `apps/web/.env.local`.

Variables:

- `NEXT_PUBLIC_API_BASE_URL`: base URL for the backend API

## Shared Workspace Contracts

The `@bete/shared` package now owns:

- room styles
- supported image MIME types
- export formats
- upload limits
- redesign request and result types
- API path constants

This keeps the frontend and backend aligned as later roadmap steps add real API integration.

## Helpful Commands

- `npm run typecheck`: run the existing package-by-package checks
- `npm run typecheck:workspace`: run the root TypeScript project references check
