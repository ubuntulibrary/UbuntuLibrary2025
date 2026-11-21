# 01 — Discovery Overview

## Scope and method

- Read-only study of the whole workspace on 2026-11-20.
- Inspected tracked source/config files, package manifests, lockfile, README, and git metadata.
- Skipped `.git` internals and generated/dependency folders. No `node_modules`, `.next`, `dist`, or `build` directory is present in this checkout.
- No install, build, lint, test, typecheck, migration, or network command was run, because the task was read-only and dependencies are not installed.
- No `.env` file exists in the workspace. `.gitignore` ignores `.env*`, but no secret values were read or needed.
- Workspace was clean before study (`git status --porcelain` empty). Only `report/` was created afterwards.

## Top-level tree

```text
PanAfricanLibrary/
├── .git/                         # git metadata, not studied internally
└── frontend/                     # the only project in this workspace
    ├── .gitignore
    ├── README.md
    ├── eslint.config.mjs
    ├── next.config.ts
    ├── package.json
    ├── package-lock.json
    ├── postcss.config.mjs
    ├── tsconfig.json
    ├── app/                      # Next.js App Router source (191 tracked files)
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── globals.css
    │   ├── icon.png
    │   ├── favicon.ico
    │   ├── favicon.iconn         # suspicious leftover filename
    │   ├── icon.pngggg           # suspicious leftover filename
    │   ├── components/
    │   │   ├── Navbar.tsx
    │   │   ├── footer.tsx
    │   │   └── common/
    │   │       ├── BookList.tsx
    │   │       ├── Breadcrumb.tsx
    │   │       └── ReaderClient.tsx
    │   └── high-school/          # 15 subject folders, 41 catalog pages
    │       ├── utils.ts
    │       ├── page.tsx
    │       └── <subject>/
    │           ├── page.tsx
    │           └── [sss-1|sss-2|sss-3]/
    │               ├── page.tsx
    │               ├── chapters.ts
    │               └── reader/
    │                   ├── layout.tsx
    │                   └── [chapter]/page.tsx
    └── public/
        ├── images/
        │   ├── UbuntuLibraryLogo.png
        │   └── roundLogo.png
        ├── file.svg
        ├── globe.svg
        ├── next.svg
        ├── vercel.svg
        └── window.svg
```

The `frontend/app/high-school/` shape above is repeated for 13 subjects with `sss-1`, `sss-2`, and `sss-3`. Two subjects, `civic-education/` and `further-mathematics/`, skip the level folders and have `chapters.ts` plus `reader/` directly under the subject.

## Projects/packages/services identified

| Project | Location | Type | Notes |
|---|---|---|---|
| `frontend` | `frontend/` | Next.js 16 single-page app / App Router | Only real project in the workspace. Private npm package named `frontend`, version `0.1.0`. |

No monorepo manifests (`pnpm-workspace.yaml`, `turbo.json`, `nx.json`, `workspace.json`) exist. No backend, database, mobile app, worker package, Docker setup, Makefile, Python project, or CI/CD configuration exists in this workspace. The product does depend on an external PDF host, but that host/code is not present here.

## Tech stack and versions

From `frontend/package.json` and resolved versions in `frontend/package-lock.json`:

| Area | Package | Declared | Locked |
|---|---|---:|---:|
| Framework | `next` | `^16.1.6` | `16.1.6` |
| UI | `react` | `^19.2.4` | `19.2.4` |
| UI | `react-dom` | `^19.2.4` | `19.2.4` |
| PDF viewer | `@react-pdf-viewer/core` | `^3.12.0` | `3.12.0` |
| PDF viewer | `@react-pdf-viewer/default-layout` | `^3.12.0` | `3.12.0` |
| Animation | `framer-motion` | `^12.23.24` | `12.23.24` |
| Icons | `lucide-react` | `^0.553.0` | `0.553.0` |
| Styling | `tailwindcss` | `^4` | `4.1.17` |
| Styling | `@tailwindcss/postcss` | `^4` | `4.1.17` |
| Language | `typescript` | `^5` | `5.9.3` |
| Lint | `eslint` | `^9` | `9.39.1` |
| Lint | `eslint-config-next` | `16.0.1` | `16.0.1` |
| Typing | `@types/node` | `^20` | locked via transitive tree |
| Typing | `@types/react` | `^19` | locked via transitive tree |
| Typing | `@types/react-dom` | `^19` | locked via transitive tree |

Lockfile is npm lockfile v3 with 509 package entries. 508 resolved tarball URLs point at `registry.npmmirror.com`, not the default npm registry. This is worth confirming if your team/CI expects the public npm registry.

## Config files

| File | Responsibility |
|---|---|
| `frontend/package.json` | Name/version, npm scripts, dependencies. |
| `frontend/package-lock.json` | Exact dependency tree; npm lockfile v3. |
| `frontend/tsconfig.json` | Strict TypeScript, `jsx: react-jsx`, `moduleResolution: bundler`, `noEmit`, `incremental`, alias `@/* -> ./*`, includes Next-generated types. |
| `frontend/next.config.ts` | Empty `NextConfig` object; no custom redirects, headers, images, or output settings. |
| `frontend/postcss.config.mjs` | Registers `@tailwindcss/postcss`. |
| `frontend/eslint.config.mjs` | Flat ESLint config using `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`; ignores `.next`, `out`, `build`, `next-env.d.ts`. |
| `frontend/.gitignore` | Ignores dependencies, Next output, env files, Vercel metadata, TypeScript build info. |
| `frontend/README.md` | Still the generic `create-next-app` README. It mentions Vercel deployment but no project-specific run/deploy details. |

## Commands declared in package.json

```bash
cd frontend
npm run dev     # next dev
npm run build   # next build
npm run start   # next start
npm run lint    # eslint
```

Not declared:

- No `test` script and no test framework/config.
- No `typecheck` script. `next build` will type-check as part of the Next build, but that was not run in this read-only pass.
- No format script or Prettier config.
- README mentions Yarn/pnpm/Bun alternatives, but the committed lockfile is npm-only.

File counts from git: 206 tracked files total — 191 under `app/`, 7 under `public/`, and 8 root config/doc files. Under `app/`: 144 `.tsx`, 42 `.ts`, 1 `.css`, plus icon/binary files.
