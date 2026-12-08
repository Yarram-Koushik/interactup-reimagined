# InteractUp — Reimagined Digital Platform

Built for the **InteractUp Nexus National Hackathon (Round 1: Website Reimagination Challenge)**.

## Highlights

- **Midnight Neon & Daylight Editorial Modes**: Instant theme switching (`html.daylight` / Midnight Neon default), Double-Bezel machined enclosures, Button-in-Button CTAs, `Ctrl/⌘+K` Quick Jump palette, and scroll progress rail.
- **30-Second Speaker Booth (`@react-three/fiber` + Web Audio API)**: Voice/cadence-reactive 3D acoustic wave field supporting both instant **Cadence Simulation** and **Live Web Audio Mic** (`getUserMedia` + `AnalyserNode`), `125–155 WPM` cadence tracking, and post-run clarity scorecard.
- **Pause-on-Loss Streak Ladder & Career Vault**: Interactive Bronze/Silver/Gold metallic 3D crest, verified LinkedIn post draft builder, and searchable Indian campus speaking/casing/wellness playbooks.
- **Full InteractUp Ecosystem**:
  - **Asymmetric Growth Architecture** (`Peer Pods`, `Case Labs`, `Leadership`, Impromptu Prompt Cycler, Wellness Headspace Check-In)
  - **National Ecosystem Hub** (`University Immersion — New Delhi`, `Startup Launchpad`, `Mind Nutrients`, `National Core Committee 2026–2027`)
  - **Live Experience Gallery & Campus Radar** (filterable archives, Student Voices, bookmarked announcements, city chapter RSVPs)
  - **3-Step Circle Matchmaker & 9-Track Application Portal** + **National Impact & Brand Legacy** modal.

## Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack), React 19, TypeScript
- **Styling & Motion**: Tailwind CSS v4, Framer Motion
- **3D WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Check

```bash
npx tsc --noEmit
npm run lint
npm run build
```
