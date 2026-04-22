# Requirements

## Functional Requirements

### FR1: Room Image Upload

- Users can upload one or more room images
- Supported formats: JPG and PNG
- MVP accepts single-image redesigns first and keeps the API ready for multi-image expansion

### FR2: Scene Understanding

- The system analyzes uploaded images to identify room surfaces such as walls, floor, and ceiling
- The system detects major furniture such as bed, desk, sofa, chair, and table
- The system derives approximate layout context, not true 3D geometry

### FR3: Style Selection

- Users can pick a style theme such as minimal, modern, gaming setup, cozy, or warm Scandinavian
- Users can optionally add a custom prompt for preferences like color palette or lighting mood

### FR4: AI Redesign Generation

- The system generates a redesigned image based on the detected layout and chosen style
- The system should preserve the original room structure and avoid unrealistic distortions

### FR5: Preview and Comparison

- Users can see the redesigned result
- Users can compare original and redesigned states in the UI

### FR6: Object Suggestion

- The system may suggest complementary changes such as lighting upgrades, storage additions, or decor improvements
- This feature is optional for MVP but reflected in the data contracts

### FR7: Export Functionality

- Users can download redesigned output as PNG in the MVP
- PDF export remains a planned enhancement and is represented in the roadmap

## Non-Functional Requirements

### NFR1: Performance

- Redesign generation target is 10 to 15 seconds per request
- Async generation states should be visible in the UI if the AI pipeline runs longer

### NFR2: Usability

- The flow should be simple: upload, choose style, generate, compare
- The product should avoid setup friction, calibration flows, or technical jargon

### NFR3: Accuracy

- Outputs should visually align with the room structure
- Minor inaccuracies are acceptable for the MVP because the product is not a 3D planner

### NFR4: Scalability

- Backend services should support concurrent requests
- AI generation and analysis requests should be rate-limited and cache-aware

### NFR5: Reliability

- The system must handle invalid file types, missing uploads, and AI generation errors gracefully
- Users should be offered retry paths

### NFR6: Compatibility

- The UI should work across modern desktop and mobile browsers
- Responsive layout is required from the start

### NFR7: Cost Efficiency

- The AI pipeline should minimize unnecessary repeated calls
- Reusable prompts, caching, and request deduplication should be considered in the architecture

## Scope Guardrails

- No full 3D reconstruction in the MVP
- No precise object measurements
- No real-time rendering engine
- The product focuses on 2D AI-generated visual redesign
