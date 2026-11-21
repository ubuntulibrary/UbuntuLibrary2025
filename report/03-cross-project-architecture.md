# 03 — Cross-Project Architecture

## Projects in this workspace

There is only one project in this checkout: `frontend` (Next.js). Therefore there is no in-repo service-to-service architecture, no shared package, and no monorepo workspace graph.

There is one important external dependency that behaves like a separate service: `https://high-school-books.vercel.app`, used only as a PDF file host. Its source code and deployment configuration are not in this workspace.

## Relationships

| From | To | Mechanism | Notes |
|---|---|---|---|
| Browser | `frontend` Next app | HTTP pages | App Router renders catalog/navigation UI. |
| `frontend` | Google Fonts | `next/font/google` at build time | Geist and Geist Mono. |
| `frontend` | `high-school-books.vercel.app` | Direct browser PDF URLs generated in `chapters.ts` | No proxy, no API contract, no auth, no integrity check. |
| `ReaderClient` | `unpkg.com` | `<Worker workerUrl="...pdfjs-dist@3.11.174...">` | Runtime CDN dependency for PDF.js worker. |
| `frontend` | Vercel deployment platform | README/naming only | No `vercel.json`, CI workflow, Dockerfile, or deploy script in repo. |

## Shared code

None across projects. Inside the single app:

- `app/components/common/BookList.tsx` is the shared catalog renderer for all 41 catalogs.
- `app/components/common/ReaderClient.tsx` is the shared PDF reader for all 41 readers.
- `app/components/common/Breadcrumb.tsx` is used by `ReaderClient` only.
- `app/high-school/utils.ts` is the single source of the external PDF base URL.
- Otherwise, subject/level folders duplicate page/layout/chapter structures rather than sharing a generator or config layer.

## Deployment setup found

- No `Dockerfile`, `docker-compose.yml`, `Makefile`, `vercel.json`, `.github/workflows/`, or other deployment/CI config exists.
- `.gitignore` includes `.vercel`, consistent with Vercel hosting, and README recommends Vercel.
- PDF filenames hosted at `high-school-books.vercel.app` suggest at least one separate Vercel-hosted asset/book service, but it is not described or referenced beyond the URL constant.
- Exact production domain of this frontend is not recorded in the repo.

## Text diagram

```text
Student browser
      |
      | 1. GET /, /high-school, /high-school/<subject>[/sss-N]
      v
Next.js frontend (this repo)
      |
      | 2. static catalog arrays from chapters.ts
      | 3. links to /.../reader/<chapter-number>
      v
Reader page + ReaderClient
      |
      | 4. Viewer fileUrl = https://high-school-books.vercel.app/...pdf
      | 5. Worker from https://unpkg.com/pdfjs-dist@3.11.174/...
      v
External PDF host / CDN
```

## Mermaid diagram

```mermaid
flowchart TD
    U[Student browser] -->|HTTP pages| FE[Next.js 16 frontend\nrepo: frontend]
    FE -->|next/font/google| GF[Google Fonts]
    FE -->|catalog links| FE
    FE -->|dynamic client reader| RC[ReaderClient\n@react-pdf-viewer/core]
    RC -->|PDF fileUrl| PDF[(high-school-books.vercel.app\nPDF host - source not in repo)]
    RC -->|pdf.js worker| CDN[(unpkg.com\npdfjs-dist 3.11.174)]
    FE -.->|README/.gitignore only| V[Vercel deployment platform\nno config in repo]
```

## boundaries and ownership questions

- The PDF host is a hard runtime dependency but has no documented owner, repo, contract, or availability expectation.
- The frontend assumes PDF paths are stable. If the host changes folder names or uses different casing/encoding, many readers break silently at view time.
- Because no deployment config exists, environment promotion, domain, and build settings are only available in external platform settings, not in the repository.
