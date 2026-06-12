# PROJECT_UNDERSTANDING.md — Cap → Attendant.dev

> Generated 2026-06-12 after cloning, installing, running, and reading the Cap codebase
> (https://github.com/CapSoftware/Cap) locally. This document covers the architecture,
> feature mapping, local dev setup actually performed on this machine, and an extension
> roadmap for transforming Cap into a customizable Loom alternative named **Attendant.dev**
> while preserving the existing architecture and maximizing code reuse.

---

## 1. What Cap Is

Cap is an open-source, privacy-focused alternative to Loom: a screen + camera + audio
recorder (desktop app) with instant shareable links, a web dashboard, team workspaces,
comments, transcription, AI summaries, and self-hostable storage (bring-your-own S3 or
Google Drive). It ships as:

| Surface | Path | Stack |
|---|---|---|
| Web app (dashboard, share pages, API) | `apps/web` | Next.js 16, React 19 |
| Desktop recorder/editor | `apps/desktop` | Tauri v2 (Rust) + SolidStart |
| CLI | `apps/cli` | Rust |
| Media processing server | `apps/media-server` | Bun + Hono + node-av (FFmpeg) |
| Background job cluster | `apps/web-cluster` | Deno + @effect/cluster |
| ~50 media crates | `crates/*` | Rust (wgpu, FFmpeg, platform capture APIs) |

**License:** AGPLv3 for the bulk of the code; MIT for the `cap-camera*` and `scap-*`
crate families (see `LICENSE`, `licenses/LICENSE-MIT`). **A rebranded fork
(Attendant.dev) is legally permitted** provided: modification notices are kept, the
combined work stays AGPLv3, and — critically (AGPL §13) — users interacting with a
hosted instance over the network must be offered the modified Corresponding Source.
"Cap" name/logo are trademarks to be replaced, which a rebrand does anyway.

---

## 2. Tech Stack

### Web (`apps/web`)
- **Framework:** Next.js 16.2.1 (App Router, Turbopack), React 19
- **Auth:** NextAuth v4 — JWT session strategy; Google OAuth, WorkOS SSO, Email OTP providers; custom Drizzle adapter (`packages/database/auth/`)
- **Data:** Drizzle ORM 0.44 over `mysql2` → MySQL 8 (PlanetScale in production; the local dev DB is literally named `planetscale`)
- **Server architecture:** Effect TS ecosystem — `@effect/platform` `HttpApi` builder for API routes, `@effect/rpc` for typed client↔server RPCs, `@effect/workflow` + `@effect/cluster` for durable background jobs, `@effect/sql-mysql2`
- **Client state:** TanStack React Query (`useEffectQuery`/`useEffectMutation` wrappers in `apps/web/lib/EffectRuntime`)
- **Styling:** Tailwind CSS 3, Radix UI primitives, `@cap/ui` shared component library
- **Storage:** AWS SDK v3 (S3 presigned URLs, multipart), MinIO for local dev, CloudFront signing optional, per-user/org custom buckets, Google Drive integration
- **Video playback:** custom MP4/HLS players (`media-chrome`, `hls.js`, Mux player for some surfaces)
- **AI/媒体 services:** Deepgram (server transcription), Groq/OpenAI (summaries, chapters, AI title), Anthropic (chat), Replicate (audio enhancement)
- **Email:** Resend + react-email templates (`packages/database/emails/`)
- **Payments:** Stripe (Pro subscriptions, per-seat `hasProSeat`, developer credit top-ups)
- **Analytics/observability:** PostHog, Tinybird (view analytics), Dub (short links), OpenTelemetry + `@kubiks/otel-drizzle`, Sentry (desktop)

### Desktop (`apps/desktop`)
- **Shell:** Tauri v2.5 (Rust), SolidStart/SolidJS SPA (dev server on port **3002**)
- **IPC:** `tauri_specta` — Rust commands/events generate `src/utils/tauri.ts` bindings (**generated; never hand-edit**)
- **Recording:** custom Rust pipeline (see §7) — `scap-direct3d` (Windows Direct3D/WGC), `scap-screencapturekit` (macOS), `nokhwa` fork + per-platform camera crates, `cpal` fork for audio, FFmpeg fork (`ffmpeg-next`) and MediaFoundation/AVFoundation hardware encoders
- **Rendering/editor:** `wgpu` 25 GPU compositing (+ Skia experiments in `rendering-skia`), out-of-process muxer (`cap-muxer`) and exporter (`cap-exporter`) sidecar binaries
- **Local captions:** `whisper-rs` and `parakeet-rs` on-device transcription (`captions.rs`)
- **Updater:** Tauri updater via CrabNebula CDN (prod config `tauri.prod.conf.json`)

### Tooling
- pnpm 10.5.2 workspaces + Turborepo 2.5; Cargo workspace (`Cargo.toml`, ~50 crates); Biome 2.2 (**tab indent, double quotes**); Rust 1.88 (`rust-toolchain.toml`); Node ≥ 20; Docker (MySQL + MinIO + media-server) for normal local dev; SST (`infra/`) for AWS infra; GitHub Actions CI.

---

## 3. Monorepo / Workspace Structure

```
Cap/
├─ apps/
│  ├─ web/               @cap/web — Next.js SaaS (dashboard, share pages, API, marketing site)
│  ├─ desktop/           @cap/desktop — Tauri v2 + SolidStart recorder/editor
│  │  └─ src-tauri/      Rust backend (commands in src/*.rs, gen/ is generated)
│  ├─ cli/               Rust CLI (record/upload from terminal)
│  ├─ media-server/      @cap/media-server — Bun+Hono FFmpeg processing (webhooks back to web)
│  ├─ web-cluster/       @cap/web-cluster — @effect/cluster runner + shard manager (Deno)
│  ├─ discord-bot/       community bot
│  └─ storybook/         @cap/storybook for packages/ui
├─ packages/
│  ├─ database/          @cap/database — Drizzle schema (31 tables), NextAuth adapter/options, emails
│  ├─ env/               @cap/env — t3-env zod schemas: server.ts / build.ts / index.ts (client)
│  ├─ ui/                @cap/ui — React components (web)
│  ├─ ui-solid/          @cap/ui-solid — Solid components (desktop; auto-imports.d.ts generated)
│  ├─ utils/             @cap/utils — shared helpers
│  ├─ web-domain/        @cap/web-domain — Effect Schema domain models (Video, User, Organisation,
│  │                     Space, Folder, Comment, S3Bucket, Storage, Policy, Rpcs, branded IDs)
│  ├─ web-backend/       @cap/web-backend — Effect services: Videos, Folders, Organisations, Spaces,
│  │                     S3Buckets, Storage (S3+GoogleDrive), Users, Loom import, Tinybird, Workflows
│  ├─ web-api-contract/  ts-rest contract shared web↔desktop (desktop.ts = /api/desktop/* endpoints)
│  ├─ web-api-contract-effect/  Effect-native contract twin
│  ├─ s3/                S3 helper package
│  ├─ sdk-embed/ sdk-recorder/  Developer SDK (embed player / recorder) — pairs with developer_* tables
│  ├─ config/ tsconfig/  shared config
│  └─ local-docker/      dev docker-compose (MySQL:3306, MinIO:9000/9001, media-server:3456)
├─ crates/               Rust media stack (see §7); MIT-licensed: scap-*, camera-*
├─ scripts/              setup.js (native deps), env-cli.js (.env wizard), build-desktop-binaries.mjs
├─ infra/                SST config (AWS)
├─ docker-compose.yml    self-hosting stack (ghcr web image + mysql + minio + media-server)
└─ turbo.json            dev depends on db:push; docker:up persistent
```

**Workspace graph (web side):**
`web-domain` ← `web-backend` ← `apps/web` / `apps/web-cluster`;
`database` ← `apps/web`, `web-backend`; `web-api-contract` ← `apps/web`, `apps/desktop`;
`env` ← everything; `ui` ← web; `ui-solid` ← desktop.

---

## 4. Frontend Architecture

### Web (`apps/web/app`)
- **Route groups:** `(site)` marketing + SEO tool pages, `(docs)` docs, `(org)` authenticated app — `dashboard/{caps,spaces,folder,analytics,settings,developers,import,refer}`, `login`, `signup`, `onboarding`, `invite/[inviteId]` — plus `s/[videoId]` (share page), `embed/[videoId]`, `c/[id]` (public collections), `admin`, `dev`, `messenger` (support chat).
- **Share page** (`app/s/[videoId]/`): SSR shell + client `Share.tsx`; `CapVideoPlayer` (MP4 progressive) and `HLSVideoPlayer` (HLS master playlists for `desktopSegments` sources), playback-source selection in `_components/playback-source.ts`, password overlay, auth/OTP overlay, comments with video timestamps, emoji reactions, transcript sidebar, AI summary + chapters, "recording in progress" live state driven by `video_uploads` phase.
- **Data fetching:** server components + Effect runtime (`EffectRuntime.runPromise` after `provideOptionalAuth`) on the server; `useEffectQuery`/`useEffectMutation` (React Query bridge) on the client; some legacy server actions under `apps/web/actions/`.
- **UI kit:** `@cap/ui` + Tailwind; org-level brand colors and logos already exist as a data model (`OrganizationBrandColors` in the contract).

### Desktop (`apps/desktop/src`)
- SolidStart file-based routes, each route ≈ a Tauri window: `(window-chrome)/new-main` (recorder home: target/camera/mic pickers), `settings/*` (incl. `integrations/s3-config`, `transcription`, `experimental`), `editor/*` (full NLE: `Timeline/` with Clip/Zoom/Mask/Text/Captions/Scene tracks, `ConfigSidebar`, `Player`, `ExportPage`), `camera` (floating preview), `in-progress-recording` (toolbar), `target-select-overlay`, `mode-select`, `recordings-overlay`, `screenshot-editor`.
- Rust state flows to UI through specta events (`RecordingStarted`, `UploadProgressEvent`, …); UI invokes generated `commands.*` from `utils/tauri.ts`.
- Stores: `~/store` (authStore, generalSettingsStore — includes user-configurable `serverUrl` for self-hosted servers).

---

## 5. Backend Architecture

### API layers (`apps/web`)
1. **Effect HttpApi routes** — `app/api/*/route.ts` built with `@effect/platform` `HttpApi` classes, converted via `apiToHandler(ApiLive)` from `@/lib/server` (pattern mandated in AGENTS.md). Services (`Videos`, `S3Buckets`, `Folders`…) are acquired in `Effect.gen` and provided with `Layer`.
2. **ts-rest desktop contract** — `app/api/desktop/[...route]/` implements `packages/web-api-contract/src/desktop.ts`: plan, profile, S3 config CRUD+test, storage integrations (S3/Google Drive), org list + **org branding PATCH**, subscribe, video delete, session request (`session.ts` — issues desktop API keys), changelog.
3. **Upload routes** — `app/api/upload/[...route]/`: `signed.ts` (presigned PUT/GET), `multipart.ts` + `multipart-utils.ts` (create/sign-part/complete), `recording-complete.ts`.
4. **Misc routes** — `video/*` (ai, delete, metadata, og image, preview, transcribe status), `webhooks` (Stripe, media-server callbacks), `cron`, `tools`, `playlist` (HLS), `thumbnail`, `notifications`, `invite`, `developer/*` (SDK API), `erpc` (Effect RPC bridge), `[[...route]]` catch-all Hono app.

### Services (`packages/web-backend/src`)
Per-domain folders follow **Repo / Policy / Rpcs / index(service)** convention:
`Videos/` (+`EffectiveVideoRules`), `Folders/`, `Organisations/`, `Spaces/`, `S3Buckets/`
(`S3BucketAccess` abstracts default vs custom bucket, path-style, signing),
`Storage/` (S3 + 32KB GoogleDrive provider + `StorageRepo`), `Users/` (+onboarding),
`Loom/` (import), `Tinybird/` (analytics ingestion), `Workflows.ts`, `Auth.ts`, `Database.ts`.
Policies (`*Policy.ts`) centralize authorization; repos own SQL; Rpcs expose typed endpoints.

### Background jobs
- `apps/web/workflows/`: `transcribe.ts`, `generate-ai.ts`, `process-video.ts`,
  `finalize-desktop-recording.ts`, `edit-video.ts`, `import-loom-video.ts`,
  `admin-reprocess-video.ts` — durable workflows (Vercel `workflow` package + `@effect/workflow`), discovered/bundled at `next dev` boot.
- `apps/web-cluster`: runs `@effect/cluster` runner + shard manager for workflow execution outside Vercel (self-host path).
- `apps/media-server`: Bun + `node-av` FFmpeg jobs (web uploads, Loom imports, edit rendering) authenticated by `MEDIA_SERVER_WEBHOOK_SECRET`, calls back `MEDIA_SERVER_WEBHOOK_URL`.

---

## 6. Database Schema (31 tables, MySQL via Drizzle — `packages/database/schema.ts`)

IDs are 15-char nanoids (`varchar(15)`), branded types from `@cap/web-domain`. Encrypted
columns (S3 creds, passwords, tokens) use AES via `crypto.ts` + `DATABASE_ENCRYPTION_KEY`.

```mermaid
erDiagram
    users ||--o{ accounts : "OAuth accounts"
    users ||--o{ sessions : ""
    users ||--o{ organizationMembers : ""
    organizations ||--o{ organizationMembers : ""
    organizations ||--o{ organizationInvites : ""
    organizations ||--o{ spaces : ""
    spaces ||--o{ spaceMembers : ""
    spaces ||--o{ spaceVideos : ""
    organizations ||--o{ folders : ""
    folders ||--o{ folders : "parentId (nested)"
    users ||--o{ videos : "ownerId"
    organizations ||--o{ videos : "orgId"
    folders ||--o{ videos : "folderId"
    videos ||--o| videoEdits : "editSpec JSON"
    videos ||--o{ comments : "text/emoji + timestamp"
    comments ||--o{ comments : "parentCommentId"
    videos ||--o| videoUploads : "upload progress/phase"
    videos ||--o{ sharedVideos : "shared into org"
    spaceVideos }o--|| videos : ""
    users ||--o{ s3Buckets : "custom S3 (encrypted)"
    users ||--o{ storageIntegrations : "s3|googleDrive"
    storageIntegrations ||--o{ storageObjects : "per-object tracking"
    users ||--o{ notifications : "view/comment/reply/reaction"
    users ||--o{ authApiKeys : "desktop API keys"
    developerApps ||--o{ developerApiKeys : ""
    developerApps ||--o{ developerVideos : ""
    developerApps ||--o| developerCreditAccounts : "micro-credit billing"
    developerCreditAccounts ||--o{ developerCreditTransactions : ""
```

Highlights worth knowing before extending:
- **`videos`**: `source` JSON discriminates `MediaConvert | local | desktopMP4 | desktopSegments | webMP4`; `effectiveCreatedAt` is a **stored generated column** (JSON_EXTRACT + STR_TO_DATE — requires real MySQL; MariaDB rejects it); per-video `settings` JSON mirrors org-level toggles (disableSummary/Captions/Chapters/Reactions/Transcript/Comments); encrypted `password`; legacy AWS columns deprecated in place.
- **`organizations`**: `customDomain` + `domainVerified`, `settings` JSON incl. `hideShareableLinkCapLogo`, `shareableLinkUseOrganizationIcon`, `aiGenerationLanguage` — **the white-label hooks already exist**.
- **Multi-tenancy:** organizations → spaces (org-internal sub-teams w/ `privacy`) → folders → videos; `sharedVideos`/`spaceVideos` are share join-tables.
- **`importedVideos`**: dedupe of Loom imports (`(orgId, source, sourceId)` PK).
- **Developer platform** (`developer*`, 7 tables): apps, allowed domains, hashed public/secret keys, external-user videos, micro-credit accounts/transactions/daily storage snapshots — the foundation for an embeddable recording SDK product.
- **NextAuth**: `accounts`/`sessions`/`verification_tokens` (JWT strategy means `sessions` is mostly legacy); `users.authSessionVersion` force-invalidates JWTs.

Migrations: `pnpm db:generate` (drizzle-kit, files in `packages/database/migrations/` —
**generated, never hand-edit**) → `pnpm db:push` for dev. CI validates the journal.

---

## 7. Recording Pipeline (Rust)

Modes (`crates/recording/src/lib.rs`): **Studio**, **Instant** (default), **Screenshot**.

```mermaid
flowchart LR
    subgraph Sources
        S[screen_capture<br/>scap-direct3d / SCK]
        C[CameraFeed<br/>nokhwa + camera-*]
        M[MicrophoneFeed cpal]
        SA[System audio]
        CU[cursor.rs<br/>position+clicks]
    end
    S --> CP[capture_pipeline]
    C --> CP
    M --> CP
    SA --> CP
    CP --> OP[output_pipeline<br/>enc-mediafoundation / enc-avfoundation / enc-ffmpeg]
    OP --> MX[cap-muxer<br/>out-of-process, crash-safe fMP4]
    CU --> PB
    MX --> PB[.cap project bundle<br/>segments/, project-config.json,<br/>RecordingMeta from crates/project]
    PB -- Studio --> ED[Editor: wgpu rendering crate<br/>frames over frame_ws → export crate]
    OP -- Instant: while recording --> UP[InstantMultipartUpload<br/>5–15MB presigned parts]
```

- **Studio** records screen/camera/mic as separate max-quality segments for the editor; cursor data is captured for later smooth re-rendering; `recovery.rs` restores crashed sessions; quality tiers Compatibility/Balanced/Ultra.
- **Instant** encodes in realtime at capped fps/resolution (free vs pro caps in `defaults.rs`) and **uploads progressively during recording** (`apps/desktop/src-tauri/src/recording.rs` → `upload.rs::InstantMultipartUpload::spawn`), so the share link is live immediately ("RecordingInProgress" on the share page).
- **Editor/export:** `crates/project` defines `ProjectConfiguration` (background gradients/images, padding, rounding, shadow, camera PIP, zoom segments, captions, timeline) persisted as `project-config.json` in the `.cap` bundle; `crates/rendering` (wgpu) composites frames both for live preview (WebSocket `frame_ws.rs`) and for `crates/export` → MP4 (H264/AAC) or GIF (`enc-gif`); export runs in the `cap-exporter` sidecar.
- **Captions:** on-device Whisper/Parakeet models (`captions.rs`) → caption track in project config; server-side transcription (Deepgram) covers uploaded videos.

## 8. Authentication Flow

```mermaid
sequenceDiagram
    participant D as Desktop (Tauri)
    participant B as Browser
    participant W as apps/web (NextAuth v4, JWT)
    participant DB as MySQL

    Note over W: Web login: Google OAuth / WorkOS SSO / Email OTP<br/>(6-digit code; printed to console if no RESEND_API_KEY)
    D->>D: start localhost loopback (tauri oauth plugin)<br/>+ cap-desktop:// deep-link listener
    D->>B: open {serverUrl}/api/desktop/session/request?type=api_key&port=N&platform=desktop
    B->>W: user signs in (NextAuth session cookie)
    W->>DB: create/lookup user, mint API key (auth_api_keys)
    W-->>D: redirect → cap-desktop://…?api_key=…&user_id=…<br/>or http://localhost:N/?api_key=…
    D->>D: authStore.set({secret:{api_key}, user_id})
    D->>W: ts-rest calls with Authorization: Bearer <api_key><br/>(packages/web-api-contract, baseHeaders)
```

- Web JWT callbacks hydrate `id`/`name`/`email`/`picture` from DB; `decodeSessionToken` rejects tokens whose `sessionVersion` ≠ `users.authSessionVersion` (kill-switch).
- Session cookie: `next-auth.session-token`, `SameSite=None; Secure` (works on localhost in browsers; note for scripted testing).
- Signup domain allow-list via `CAP_ALLOWED_SIGNUP_DOMAINS`; org email-domain capture + WorkOS org mapping for enterprise SSO.
- Desktop honors a **user-configured `serverUrl`** (settings) — self-hosted servers are first-class; `server-url-routing.ts` decides loopback vs deep-link flows.

## 9. Upload & Sharing Workflow

**Instant mode (share-while-recording):**
1. Desktop creates the video record (web API) → gets `videoId` + share link (`{WEB_URL}/s/{id}`), copies it to clipboard immediately.
2. `InstantMultipartUpload` streams 5–15MB parts to presigned URLs from `/api/upload/multipart/*` with network-loss recovery (5-min reconnect window); `video_uploads` row tracks `uploaded/total/phase`.
3. On stop: complete multipart, upload thumbnail, `recording-complete` → workflow `finalize-desktop-recording` → Deepgram `transcribe` → `generate-ai` (summary, chapters, title) gated by org/video settings.
4. Share page polls/streams progress: viewers can watch while upload is in flight.

**Studio mode:** record → edit in desktop editor → export MP4 locally → `ShareButton` uploads via the same presigned/multipart routes (`source: desktopMP4`) → same post-processing.

**Web/import sources:** browser upload or Loom import (`dashboard/import/loom`, `Loom/ImportVideo.ts`) → `media-server` FFmpeg processing → `webMP4`.

**Playback:** S3 (default bucket, custom user/org bucket, or Google Drive via signed proxy) → MP4 progressive or HLS playlist route; OG image route renders rich link previews; optional per-video password; per-org custom domains serve share pages.

## 10. Build & Deployment

| Pipeline | File | What it does |
|---|---|---|
| CI | `.github/workflows/ci.yml` | Biome, typecheck, clippy/fmt, tests |
| Desktop release | `.github/workflows/publish.yml` | `tauri build` (sidecars via `scripts/build-desktop-binaries.mjs`), signed; updater feed at CrabNebula CDN (`tauri.prod.conf.json`, identifier `so.cap.desktop`) |
| Web image | `docker-build-web.yml` | `ghcr.io/capsoftware/cap-web` |
| Media server image | `docker-build-media-server.yml` | standalone Dockerfile |
| Self-host smoke | `test-self-hosting.yml` | compose stack validation |
| Migration safety | `validate-migration-journal.yml` | drizzle journal integrity |

- **Cap Cloud:** Vercel (web) + PlanetScale + S3/CloudFront + Tinybird + web-cluster; `infra/sst.config.ts` for AWS pieces.
- **Self-host:** `docker-compose.yml` = web + mysql:8 + minio + media-server with sane defaults; `docker-compose.coolify.yml` variant. Required env minimum: `DATABASE_URL`, `WEB_URL`/`NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `DATABASE_ENCRYPTION_KEY`, `CAP_AWS_*`, `S3_*` (full matrix in `packages/env/server.ts`).
- **Desktop versioning:** `apps/desktop/src-tauri/Cargo.toml` + conf files; `.cap` file association; deep-link scheme `cap-desktop`.

---

## 11. Local Dev Environment (this machine — what was actually done)

Constraints found: **no Docker, no Rust/MSVC toolchain**; port 3000 occupied by another
project (`F:\DeployTalk`); port 3306 occupied by Laragon's MySQL 9.6. Working setup:

| Service | Where | Notes |
|---|---|---|
| MySQL **8.0.28** | `f:\Recorder\services\mysql` (zip dist), datadir `mysql-data`, **port 3307** | root/no password; DB `planetscale`; schema pushed (31 tables). MariaDB was tried first and **rejected the `effectiveCreatedAt` generated column** — use real MySQL. |
| MinIO | `f:\Recorder\services\minio\minio.exe`, ports 9000/9001 | creds `capS3root`/`capS3root`, bucket `capso` (anonymous download), `mc.exe` alias `localminio` |
| Web app | `apps/web` → `pnpm dev`, **http://localhost:3001** | `.env` at repo root (PORT=3001, URLs on 3001, `DATABASE_URL` on 3307) |

Start everything after a reboot:
```powershell
Start-Process f:\Recorder\services\mysql\bin\mysqld.exe -ArgumentList '--datadir=f:\Recorder\services\mysql-data','--port=3307','--mysqlx=0' -WindowStyle Hidden
$env:MINIO_ROOT_USER='capS3root'; $env:MINIO_ROOT_PASSWORD='capS3root'
Start-Process f:\Recorder\services\minio\minio.exe -ArgumentList 'server','f:\Recorder\services\minio-data','--address',':9000','--console-address',':9001' -WindowStyle Hidden
cd f:\Recorder\Cap\apps\web; pnpm dev   # http://localhost:3001
```

**Verified end-to-end:** HTTP 200 on `/login`; email OTP flow executed (code printed to
dev console since `RESEND_API_KEY` is unset); user + default organization rows created in
MySQL. ✔

**Desktop app status:** ✅ building and running from source (first build completed 2026-06-12).
Toolchain installed: rustup Rust 1.88.0 (user-scope), VS Build Tools 17.14 (VCTools workload +
Windows SDK + CMake + `VC.Llvm.Clang` component — setup.js reads libclang from the VS install;
vcpkg from CONTRIBUTING.md is NOT actually needed, `cap-setup` ships prebuilt FFmpeg instead).
Notes specific to this machine:
- `f:\Recorder\Cap\target` is a **junction → `C:\cap-target`** (F: lacked space; repo scripts
  hardcode `target/` paths, so a junction beats `CARGO_TARGET_DIR`).
- `scripts/setup.js` was patched (execFile + `-products *` for vswhere) so Build-Tools-only
  machines get a valid `LIBCLANG_PATH` — keep across upstream merges.
- Run with `pnpm dev:desktop` (ensure `%USERPROFILE%\.cargo\bin` is on PATH); UI dev server
  on 3002, app window launches when the debug build finishes.

---

## 12. Feature → Module Map

| Feature | Web | Desktop / Rust | Data |
|---|---|---|---|
| Record screen/cam/mic | — | `crates/recording`, `scap-*`, `camera-*`, `feeds/` | `.cap` bundle |
| Instant share link | `api/upload/*`, `s/[videoId]` | `recording.rs`, `upload.rs` | `videos`, `video_uploads` |
| Editor (zoom, bg, captions) | `s/[videoId]/edit` (web trim) | `routes/editor/*`, `crates/{project,rendering,editor,export}` | `videoEdits`, project-config.json |
| Share page & embeds | `app/s`, `app/embed`, `playlist`, `thumbnail`, `video/og` | — | `videos` |
| Comments & reactions | `Share.tsx` toolbar, `api/video/comment` | — | `comments` |
| Notifications | `dashboard/_components/Notifications`, `api/notifications` | `notifications.rs` (native) | `notifications` |
| Transcription | workflow `transcribe.ts` (Deepgram) | `captions.rs` (Whisper local) | `videos.transcriptionStatus`, VTT in S3 |
| AI summary/chapters/title | `generate-ai.ts`, `api/video/ai` | — | `videos.metadata` |
| Orgs/Spaces/Folders | `dashboard/*`, `web-backend/{Organisations,Spaces,Folders}` | org picker in editor share | `organizations*`, `spaces*`, `folders` |
| Custom domain | `web-backend` domain utils, org settings UI | — | `organizations.customDomain` |
| **Org branding (colors/logo)** | `api/desktop/[...route]/organization-branding.ts` | `editor/BrandColorsDropdown.tsx` | `organizations.iconUrl/settings`, contract `OrganizationBrandColors` |
| BYO storage | `web-backend/{S3Buckets,Storage}` | `settings/integrations/*` | `s3Buckets`, `storageIntegrations`, `storageObjects` |
| Loom import | `dashboard/import/loom`, `Loom/`, `import-loom-video.ts` | — | `importedVideos` |
| Pro / billing | Stripe webhooks, `upgrade.tsx` | license screens | `users.stripe*`, `organizationMembers.hasProSeat` |
| Developer SDK | `app/api/developer`, `dashboard/developers`, `sdk-embed`, `sdk-recorder` | — | `developer*` (7 tables) |
| Support messenger | `app/messenger` | — | `messenger*` |

---

## 13. Extension Roadmap → Attendant.dev

Guiding principles (per repo conventions + this exercise):
**extend, don't rewrite; additive schema changes only; keep the ts-rest/Effect contracts
backward compatible (released desktop apps talk to your server); never edit generated
files; follow Biome/clippy invariants in AGENTS.md.**

### Phase 0 — Fork hygiene & compliance (no product change)
- Keep `upstream` git remote; rebase/merge upstream regularly. All Attendant changes should be additive (new files, env-driven config) to minimize merge conflicts.
- AGPL §13 compliance: add a "Source" link in the footer pointing at your public fork; keep LICENSE + modification notices.
- Stand up own infra accounts: S3/MinIO, Resend domain, Stripe, Deepgram/Groq keys (all optional-by-env already), CrabNebula (or self-hosted updater endpoint).

### Phase 1 — Centralized branding layer (the actual "rename")
*Affected modules:* `packages/env` (build.ts/index.ts), `packages/ui` (logos), `apps/web/app/layout.tsx` + `(site)` metadata, `packages/database/emails/*` (from-name, footer), `apps/desktop/src-tauri/tauri.conf.json` + `tauri.prod.conf.json`, icons (`app-icon.png`, `src-tauri/icons/*`), deep-link scheme, CLI installer routes (`install-cli.*`).
*Approach:* introduce one brand module (e.g. `packages/config/brand.ts` exporting name, domain, support email, logo paths, driven by `NEXT_PUBLIC_*` envs with Cap-compatible defaults) and refactor call-sites to consume it — grep shows ~166 `cap.so`/`cap.link` literals in `apps/`, mostly marketing/SEO pages and tests; product code largely already uses `WEB_URL`/`VITE_SERVER_URL`/`serverUrl`.
*Desktop renames are config-only:* `productName: "Attendant"`, `identifier: "dev.attendant.desktop"`, scheme `attendant-desktop://` (mirror change in `apps/desktop/src/utils/auth.ts` consumers is not needed — plugin reads the conf), new WiX upgradeCode GUIDs, updater endpoint.
*Backward compat:* keep `cap-desktop` scheme additionally registered during a transition if you must support existing installs; keep `.cap` file association (project format unchanged).

### Phase 2 — Customization features (reuse existing seams)
1. **Per-workspace share-page theming** — *extend* `organizations.settings` JSON (additive keys) + `OrganizationBrandColors` contract + `s/[videoId]` components; the toggle precedent (`hideShareableLinkCapLogo`, `shareableLinkUseOrganizationIcon`) shows the exact pattern. No new tables needed.
2. **Custom email templates per org** — extend `packages/database/emails/` components to read brand module + org icon; impact: email render functions only.
3. **White-label desktop distribution** — parametrize `tauri.conf.json` via the existing `prodBeforeBundle.js` hook; sidecar names stay (`cap-muxer` etc. are internal).
4. **New storage providers** (e.g. Azure Blob, R2-specific flows) — implement alongside `Storage/GoogleDrive.ts` following `StorageProvider` enum + `storageIntegrations.encryptedConfig`; `S3BucketAccess` already abstracts signing.
5. **Embeddable recorder SDK for customers** — `packages/sdk-recorder`/`sdk-embed` + `developer_*` tables + `dashboard/developers` are a working scaffold; extend `developerApps` rather than building new auth.

### Phase 3 — Product extensions (candidates, in increasing effort)
- Org-default video settings inheritance UI (data model exists, video.settings ⊂ org.settings).
- Webhooks/Zapier on `video.created`/`comment.created` (new `webhooks` table + emit from `Videos` service; Effect workflow retries for delivery).
- Workspace analytics export (Tinybird service already ingests views).
- SSO hardening for self-host (WorkOS provider exists; add OIDC generic provider in `auth-options.ts` providers array — additive).
- Live streaming/webinar mode (large: extends `output_pipeline` + new playback surface).

### Impact-analysis template (use before every feature, per task requirement)
```
Feature: <name>
Affected modules: schema.ts tables? web-domain models? web-backend service/policy/repo?
  API routes (Effect HttpApi or ts-rest contract — is it a breaking change for shipped desktops?)?
  web UI routes? desktop UI routes? Rust crates? generated bindings (tauri.ts — regenerate, don't edit)?
Data migration: additive column/table? backfill script (see migrations/orgid_backfill.ts precedent)?
Backward compat: old desktop clients, existing share links, self-hosted env defaults.
Rollout: env-flag default-off (packages/env optional var), org-settings toggle, or crates/flags.
Checks: pnpm db:generate; scoped biome; cargo check -p <crate>; pnpm typecheck if shared types.
```

### Recommendations
1. **Run real MySQL 8 everywhere** (generated column blocks MariaDB).
2. **Treat `packages/web-domain` + contracts as the source of truth**; UI and Rust follow.
3. **Don't fork the `.cap` project format** — the editor/export/recovery stack all parse it.
4. Keep marketing `(site)` pages out of the fork build (or replace wholesale) — they carry most hardcoded Cap branding and SEO content.
5. Add an `ATTENDANT.md`-style overlay doc rather than editing AGENTS.md, so upstream merges stay clean.
6. Watch `app/api/desktop/[...route]/session.ts` + `auth_api_keys` when touching auth — desktop sign-in spans three components (browser, loopback server, deep link).
