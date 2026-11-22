# SealForms

**Live app:** `https://your-live-app-url.example`  
**GitHub repo:** `https://github.com/your-name/sealforms`  
**Demo video:** `https://your-demo-video-url.example`

SealForms is a compact feedback product for teams that need both openness and discretion:

- public feedback that stays readable and easy to share
- secure reports that are encrypted before they touch storage
- Walrus-backed proof that submissions were persisted
- a simple admin surface for reviewing intake, exporting CSV, and showing judges the storage trail

## Why it exists

Most feedback tools force one emotional posture onto every submission. SealForms separates the flows:

- **Public feedback** is for ideas, requests, and product signal.
- **Secure submissions** are for sensitive reports that should be encrypted before storage and hidden from casual review.

That split keeps the product simple while making the privacy model legible in a demo.

## Feature overview

- landing page with public-vs-secure explanation
- custom form builder with add/remove fields and required/optional toggles
- public submission form
- textareas, dropdowns, checkboxes, star ratings, URL fields, screenshots, and video uploads
- shareable form links
- Walrus-backed submission persistence
- Seal-style encryption path for secure reports
- upload handling for media
- admin dashboard with:
  - Walrus blob/object IDs
  - `Stored on Walrus` badges
  - `Encrypted with Seal` badges
  - locked secure-report previews
  - CSV export
  - filtering and review-status updates
  - demo-data seeding for judging

## Architecture

```text
Browser form
   |
   | public submission
   v
structured JSON ----------> Walrus blob
   |
   v
local JSON index/cache for dashboard UI

Browser form
   |
   | secure submission
   v
Seal encryption in client ---> encrypted JSON ---> Walrus blob
   |
   v
local metadata-only index/cache for dashboard UI
```

The local `data/` directory is only a temporary development index/cache so the UI can render quickly. It is not intended to be the primary storage layer.

## Walrus storage

Public submissions are serialized as structured JSON and uploaded as Walrus blobs. Uploaded media is also pushed to Walrus and the returned blob/object identifiers are preserved in the dashboard.

When `NEXT_PUBLIC_WALRUS_PUBLISHER_URL` and `NEXT_PUBLIC_WALRUS_AGGREGATOR_URL` are configured, SealForms uses Walrus HTTP endpoints. Without them, the app falls back to a local mock implementation with the same interface so development can continue.

## Seal encryption

Secure reports are encrypted on the client before upload. Only the encrypted payload is uploaded to Walrus; raw secure fields are never written into the Walrus blob.

Current implementation uses a **mock/dev encryption fallback** when real Seal configuration is absent. The code is intentionally structured for later replacement with:

- real `@mysten/seal` client setup
- a Sui access policy
- admin-only decrypt permissions
- encrypted media handling for screenshots/videos

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Copy `.env.example` to `.env.local` and fill values as needed:

```bash
NEXT_PUBLIC_WALRUS_PUBLISHER_URL=
NEXT_PUBLIC_WALRUS_AGGREGATOR_URL=
WALRUS_NETWORK=testnet
NEXT_PUBLIC_SEAL_PACKAGE_ID=
NEXT_PUBLIC_SEAL_POLICY_ID=
NEXT_PUBLIC_SEAL_KEY_SERVER_IDS=
```

## Demo flow

1. Open `/demo`.
2. Create a sample form with mixed field types and required/optional toggles.
3. Submit one public feedback item.
4. Submit one secure bug report.
5. Open the admin dashboard and show:
   - Walrus blob IDs
   - Seal encryption status
   - filters
   - status updates
   - CSV export
6. If the dashboard is empty, use **Load demo-ready sample data**.

## Demo video script

**0:00–0:12** — “SealForms gives teams one clean place for both open feedback and sensitive reports.”

**0:12–0:30** — Show public vs secure copy on the landing page, then build a form with textarea, dropdown, checkbox, rating, URL, and upload fields.

**0:30–0:55** — Open the shareable form link and submit a public feedback item with visible values.

**0:55–1:20** — Submit a secure bug report and explain that Seal encrypts before Walrus upload.

**1:20–1:55** — Open admin, show Walrus blob IDs, locked secure preview, severity, filters, and move one item to `reviewing`.

**1:55–2:15** — Export CSV and show that secure rows include metadata only.

**2:15–2:30** — Close with: “Simple intake, verifiable storage, privacy where it matters.”

## Hackathon submission checklist

- [x] clear problem statement
- [x] public feedback flow
- [x] secure encrypted flow
- [x] Walrus-native storage path
- [x] Seal-ready encryption architecture
- [x] custom form builder
- [x] rich input coverage
- [x] shareable form links
- [x] dashboard proof surface
- [x] dashboard filtering
- [x] review/status updates
- [x] CSV export
- [x] empty/demo states
- [x] polished README
- [ ] record demo video
- [ ] add screenshots/GIFs
- [ ] deploy to Vercel

## Deployment notes

SealForms is intentionally lean:

- no auth
- no payments
- no unnecessary smart-contract surface

That keeps the app easy to deploy on Vercel and easy for judges to understand in under a minute.

---

## Cloud Engineering & DevOps

*Repository-specific account of implemented and documented engineering work; planned infrastructure is not presented as experience.*

### Cloud platforms
- Next.js feedback-form product scaffold with planned Vercel deployment and Walrus/Seal storage flows.
- README still contains placeholder live/demo URLs and explicitly lists deployment as incomplete.

### DevOps & CI/CD
- Repository records development and feature tasks; no verified deployed CI/CD pipeline or container lifecycle is claimed.
- No Terraform or Kubernetes implementation is evidenced.

### Networking & API engineering
- Public/secure form flows and proposed Walrus persistence/encryption integration; verify real external-provider receipts before making execution claims.
- API validation/auth/security depth should be evaluated against code rather than inferred from the feature list.

### Monitoring & reliability
- The README describes admin export and status handling; no production uptime, tested backups or on-call monitoring evidence.
- Preserve the project's explicit incomplete video/screenshot/deployment status.

### Architecture & infrastructure diagram

```mermaid
flowchart LR
  U[Feedback author] --> F[Local form application]
  F --> Q[Public and secure submission flows]
  Q -. verify integration .-> W[Walrus and Seal services]
  F -. deploy pending .-> V[Vercel]
```

**Deployment:** Not deployed — original README uses placeholders

**Technical documentation:** [Feature overview](README.md#feature-overview) · [Deployment notes](README.md#deployment-notes).

**Evidence boundary:** Do not use example URLs or roadmap bullets as evidence of live APIs or cloud operations.
