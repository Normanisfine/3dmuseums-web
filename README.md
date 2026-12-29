# 3dmuseums-web

The Next.js frontend for SeeMuseums, a B2B workspace for organizing museum artifacts and managing 3D reconstruction assets.

## Local development

Requires Node.js 20.19 or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

## API contract

The backend-generated schema at `3dmuseums-platform/openapi/openapi.yaml` is the authoritative HTTP contract. Generated TypeScript client code belongs in `src/api/generated/` and must not be edited manually.

Regenerate the typed client after backend schema changes with `npm run generate:api`.

Local browser requests are proxied to `PLATFORM_API_URL` (default `http://127.0.0.1:8000`). In development only, requests use `NEXT_PUBLIC_DEV_USER` (default `frontend-local`) with the backend development authentication adapter. Production builds never send this header.

Reconstruction workflow and Gaussian viewer implementation are deferred from this phase.

## Collection recovery

Use **Archived** on Projects or Artifacts, select the record and choose **Restore**.
Restore a parent project first. Its active artifacts reappear automatically, while
individually archived artifacts stay archived. Dashboard totals use the same filters.

The [web design log](DESIGN_LOG.md) records the interaction, data and testing decisions.
