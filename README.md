# Secureframe Digital Sales Room

One branded room per deal. The rep curates everything the buyer needs,
and can see what actually got watched, read, and shared.

Demo story: **Meridian Robotics**, a $380,000 Platform License in Proposal.
Champion is David Park, VP of Engineering. Rep is Sarah Chen.

Built with Next.js and Tailwind CSS. No database.

## Run it

```bash
# 1. Start the CRM server
# Get the binary for your computer from
# https://github.com/secureframe/salesroom-crm-servers
chmod +x ./crm-server-linux-amd64   # or darwin-arm64 on a Mac
./crm-server-linux-amd64            # runs on http://localhost:8080

# 2. Run this app
npm install
npm run dev                         # http://localhost:3000
```

## Demo logins

Password for everyone is `demo1234`.

| Who | Email | Opens |
| --- | --- | --- |
| Rep | sarah.chen@salesroom.io | Seller Portal |
| Rep | marcus.thompson@salesroom.io | Seller Portal |
| Buyer | d.park@meridianrobotics.com | Buyer Portal, Meridian Robotics |
| Buyer | p.sharma@velorahealth.com | Buyer Portal, Velora Health |
| Buyer | e.rodriguez@velorahealth.com | Buyer Portal, Velora Health |

## What is built

Seller Portal (`/seller`):

- **A. Account Snapshot** — revenue, employees, HQ, ICP fit, tech stack, news
- **B. Stakeholder Map** — contacts by role, with engagement bars
- **C. Content Hub** — all 16 content assets, with a working video player. The featured demo is the Analytics Dashboard Walkthrough. The video links are placeholders from the CRM seed data.
- **D. Deal Overview and Timeline** — stage, amount, close date, next step, and a shared checklist
- **E. Activity Feed** — what was viewed and watched, and who has gone quiet
- **F. Internal Notes** — seller only, never shown to the buyer

Buyer Portal (`/buyer`):

- **Resources** — the main tab. Search and filter the content, watch the demos, and check off next steps.
- **Security & Trust** and **Quotes & Contract** — proposal, pricing guide, and ROI template.

The seller can change which modules show, pick featured content, and preview the room as the buyer.

## How it works

The CRM only lets you read data, not save it. So room settings, notes,
checklist changes, and activity are saved in the browser, per account.
If the CRM server is not running, the app uses the same seed data built in,
and the header says so.

## AI tools used

- Claude Code — code generation and iteration support while building the app.

## Libraries and APIs

- Next.js, React, Tailwind CSS
- Secureframe CRM API server — local binary with accounts, contacts, opportunities, content, and login
- YouTube embeds for the video assets
