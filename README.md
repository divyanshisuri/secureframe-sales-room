# Secureframe Digital Sales Room

A working mini Digital Sales Room: one branded destination per deal, where the
rep curates everything the buyer needs and can finally see what actually got
consumed, by whom, and what mattered.

**Concept:** Champion Enablement Room, with the Deal Detective feed underneath.
The room is built for the champion to sell internally, and the seller can see
whether that is actually happening. The demo story is **Meridian Robotics** —
a $380,000 Platform License in Proposal, champion David Park (VP of
Engineering, engagement 85), rep Sarah Chen.

**Stack:** Next.js (App Router, TypeScript) + Tailwind CSS. No database, no
extra services.

## Run it

```bash
# 1. Start the CRM API server (from the Secureframe repo)
#    Download the binary for your platform from
#    https://github.com/secureframe/salesroom-crm-servers, then:
chmod +x ./crm-server-linux-amd64   # or darwin-arm64 on Apple Silicon
./crm-server-linux-amd64            # serves http://localhost:8080

# 2. Install and run this app
npm install
npm run dev                         # http://localhost:3000
npm run build                       # production build check
```

## Demo logins

Password for every demo user is `demo1234`.

| Who | Email | Lands on |
| --- | --- | --- |
| Rep | sarah.chen@salesroom.io | Seller Portal |
| Rep | marcus.thompson@salesroom.io | Seller Portal |
| Buyer | d.park@meridianrobotics.com | Buyer Portal (Meridian Robotics) |
| Buyer | p.sharma@velorahealth.com | Buyer Portal (Velora Health) |
| Buyer | e.rodriguez@velorahealth.com | Buyer Portal (Velora Health) |

## What is built

Seller Portal (`/seller`) — mission control for the rep:

- **A. Account Snapshot** — revenue, employees, HQ, industry, ICP fit, tech
  stack, recent news, plus enrichment (compliance, funding, hiring signals,
  social presence).
- **B. Stakeholder Map** — every contact by role (Champion, Economic Buyer,
  Technical Evaluator, End User, Executive Sponsor) and seniority, with
  engagement bars. The champion is highlighted; disengaged stakeholders
  (score under 50) are flagged, and the Economic Buyer gap is called out.
- **C. Content Hub** — all 16 real content assets, with a working YouTube
  video player. Watch progress is saved and surfaced in the activity feed.
  The featured demo is the Analytics Dashboard Walkthrough; the seed video
  links are placeholders from the CRM.
- **D. Deal Overview and Timeline** — stage, amount, close date, days in
  stage, next step, competitors, and a mutual action plan checklist both
  sides can check off.
- **E. Activity and Engagement Feed** — recent views and watches, breadth /
  depth / recency summary, and the stall risk stated plainly (who has gone
  quiet, not just a view counter).
- **F. Internal Notes** — seller-only notes for strategy, competitive intel,
  and risks. Never rendered in the buyer view.

Buyer Portal (`/buyer`) — the room the buyer actually sees, styled on the
Secureframe screenshots (dark navy-to-green gradient header, rep card with
Book a meeting / Chat with support, white cards):

- **Resources** (the main tab) — the configured content grid with search and
  type filters, featured content first, a champion kit with a forwardable
  one-pager and a copyable room link, product demo videos, and the shared
  next-steps checklist.
- **Security & Trust** and **Quotes & Contract** tabs — the proposal, pricing
  guide, and ROI template for the live opportunity.

The seller can configure the room (toggle modules, pick featured content,
toggle the champion kit) and preview it as the buyer with one click.

## Architecture

```
app/
  page.tsx      login chooser (demo logins prefilled)
  seller/page.tsx   Seller Portal — modules A–F + room config
  buyer/page.tsx    Buyer Portal — Resources / Security / Quotes
components/room.tsx TopBar, hero styling, ContentCard, VideoPlayer
lib/
  crm.ts    API client + login + seed fallback
  seed.ts   seed data copied verbatim from the live CRM API
  store.ts  localStorage store for everything the API cannot save
  types.ts  Account / Contact / Opportunity / Content / Enrichment
```

### The read-only API is a design decision, not a gap

The CRM API server exposes GET endpoints only (plus login). There is no
endpoint to save a room configuration, a note, a checklist change, or an
engagement event. So all of that lives client-side in `localStorage`, keyed
per account (`salesroom.config.<account>`, `salesroom.notes.<account>`,
`salesroom.activity.<account>`, `salesroom.checklist.<account>`,
`salesroom.watch.<account>`). The seller-to-buyer preview is a client-side
toggle for the same reason. In a production version, these would be POST
endpoints on the CRM; the UI is already shaped around that boundary.

### Live data, with a seed fallback

When the CRM binary is running on `localhost:8080`, the app logs in with a
JWT and fetches accounts, contacts, opportunities, content, and enrichment
live (via a Next.js rewrite to the API, so no CORS setup is needed). When the
binary is not running, it falls back to `lib/seed.ts`, which is the seed data
copied verbatim from the live API on Dec 22, 2026: 3 accounts (Meridian
Robotics, Velora Health, Stratos Cloud Systems), 16 contacts, 5
opportunities, 16 content assets (5 videos, 3 case studies, 5 documents,
3 one-pagers), 3 enrichment records. The header shows "Live CRM" or
"Seed data" so it is always clear which one you are looking at.

## AI tools used

- **Muse** — scaffolding, implementation, debugging, and documentation for
  this project.
- **Claude Code** — code generation and iteration support while building the
  app.

These tools were used as development tools only. They are not authors of
this work and are not contributors to this repository.

## Third-party libraries and APIs

- Next.js, React, Tailwind CSS (npm).
- Secureframe CRM API server (`https://github.com/secureframe/salesroom-crm-servers`)
  — local mock CRM binary providing account, contact, opportunity, content,
  and enrichment data plus JWT auth. No signups or API keys required.
- YouTube embeds for the video content assets (URLs come from the CRM API).
