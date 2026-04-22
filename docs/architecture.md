# Architecture

## System Overview

The architecture keeps the spirit of the uploaded PDF by separating frontend experience, prompt processing, AI orchestration, and export logic. The main difference is that the pipeline now targets room redesign instead of poster generation.

## High-Level Flow

1. User uploads room image in the web app
2. Upload service validates file type and size
3. Scene analysis service extracts room surfaces, large furniture, and layout hints
4. Style planner combines analysis output with the selected style and optional prompt
5. Redesign generator creates a new room concept image
6. Response composer returns the redesigned asset, reasoning summary, and optional suggestions
7. Export service prepares PNG first and PDF later

## Frontend

- Next.js app for the upload and comparison workflow
- Responsive layout for desktop and mobile
- Client-side preview for uploaded images
- Generation state, error state, and retry entry points

## Backend

- Express API for upload validation, style metadata, and redesign requests
- AI service layer wrapped behind provider-agnostic interfaces
- Future-ready modules for auth, billing, storage, and caching

## Core Modules

### Upload Module

- Validates JPG and PNG files
- Enforces size limits
- Produces temporary asset metadata for downstream services

### Scene Analysis Module

- Summarizes visible surfaces and major furniture
- Produces lightweight layout notes
- Supplies structured context to the generation pipeline

### Prompt Planning Module

- Merges room analysis with style intent
- Applies scope guardrails so the AI output stays close to the original room geometry

### Redesign Generation Module

- Calls the AI provider
- Tracks latency, retries, and failure states
- Returns redesigned asset metadata and optional suggestion items

### Export Module

- Supports PNG output in MVP
- Leaves room for PDF export after the redesign flow stabilizes

## Data Model Direction

### Users

- `id`
- `name`
- `email`
- `password_hash`
- `role`
- `subscription_plan`
- `created_at`

### Projects

- `id`
- `user_id`
- `source_image_url`
- `style`
- `custom_prompt`
- `status`
- `created_at`

### Redesign Results

- `id`
- `project_id`
- `analysis_summary`
- `redesign_image_url`
- `export_format`
- `created_at`

## Operational Considerations

- Rate limit AI-heavy endpoints
- Add request caching for repeated scene analyses
- Separate upload and generation steps so storage can scale independently
- Log generation failures with enough context for retry and support workflows
