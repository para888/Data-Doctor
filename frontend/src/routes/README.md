# Routes

This frontend uses TanStack Router with file-based route definitions. Each route module exports a `Route` created with `createFileRoute`.

| File | URL |
| --- | --- |
| `index.tsx` | `/` |
| `workspace.$section.tsx` | `/workspace/:section` |
| `__root.tsx` | root layout; renders the active route through `<Outlet />` |

`routeTree.gen.ts` contains the route tree used by `router.tsx`. If you add or rename route files, update the generated route tree to match.
