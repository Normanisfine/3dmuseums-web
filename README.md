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
npm run build
```

## API contract

The backend-generated schema at `3dmuseums-platform/openapi/openapi.yaml` is the authoritative HTTP contract. Generated TypeScript client code belongs in `src/api/generated/` and must not be edited manually.

The current route foundations remain contract-neutral until that schema is committed. Reconstruction workflow and Gaussian viewer implementation are deferred from this phase.
