# 🏆 IPL Analytics Dashboard

A full-stack cricket analytics web app built on ball-by-ball data from every IPL match ever played (2008–2025). Covers 1,169 matches, 18 seasons, and 462 players across all 10 active franchises.

**Live demo → [your-netlify-url-here]**

---

## Screenshots
<img width="1795" height="933" alt="image" src="https://github.com/user-attachments/assets/60e05b77-b70c-4883-a18f-d8f8f2c0a94a" />
<img width="1628" height="897" alt="image" src="https://github.com/user-attachments/assets/3d106b0a-f4e5-48a6-b1ba-643b352b32bd" />
<img width="1516" height="599" alt="image" src="https://github.com/user-attachments/assets/4d0006e9-613e-4d77-86a4-2b3f2899044f" />


---

## What It Does

Most IPL stats sites show you a simple leaderboard. This goes further — it lets you ask questions like:

- Does Mumbai Indians actually perform better at home than away?
- When Chennai Super Kings win the toss, does it actually help them?
- How did Yuzvendra Chahal's numbers differ at RCB vs Rajasthan Royals?
- How has KKR's win rate trended season by season from 2012 to 2024?
- Who is RCB's toughest opponent historically, and by how much?

Every section has **season-range filters** so you can slice any window — e.g. 2015–2019 only — and the numbers update live.

---

## Features

### 📊 Overview
- Matches played per season (2008–2025) with bar chart
- Toss win → match win analysis (spoiler: it's almost a coin flip at 51.6%)
- Top 5 highest team innings scores ever

### 🏟️ Teams
- All 10 franchises ranked by wins and win rate
- Click any franchise for a **full deep-dive**:
  - Home vs Away win % comparison
  - Toss impact breakdown (won toss + won match / lost toss + still won, etc.)
  - Season-by-season win % line chart with home/away overlay
  - Top batters and bowlers for that specific franchise
- Season range filter applies across all metrics

### 🏏 Batters
- Top 15 leaderboard filterable by franchise and metric (Runs / Sixes / Fours / Matches)
- Color-coded by primary franchise
- Highlights players who played for multiple teams

### 🎳 Bowlers
- Top 15 wicket-takers filterable by franchise
- Bowling insights panel

### ⚔️ Head-to-Head
- Select any franchise and see their W/L record against every other team
- Win % bars sorted from best to worst matchup
- Full **10×10 rivalry heatmap matrix** — all teams vs all teams at a glance
- Color-coded by dominance level (≥65% teal, 50–64% team color, <35% red)

### 🔍 Player Search
- Search across 462 players by name with autocomplete
- Career stats broken down **by each franchise they played for**
- Bar charts comparing runs/wickets across franchises for players who moved teams
- Quick-pick featured batters and bowlers

### 🏆 Records
- All-time batting, bowling and tournament milestones

---

## Data

Source: **[Cricsheet](https://cricsheet.org/)** — open ball-by-ball JSON data for every IPL match.

The raw data is a folder of 1,169 individual match JSON files. A Python script pre-processes all of them to produce the aggregated `stats.json` used by the frontend:

- Runs, sixes, fours per batter **per franchise** (tracked via `info.players` per match, not just innings team)
- Wickets per bowler per franchise
- Per-team per-season: wins, matches, home wins, home matches, away wins, away matches, toss win/loss → match win/loss
- Head-to-head win/loss records across all franchise pairs
- Team name normalisation across 18 seasons (`Delhi Daredevils` → `Delhi Capitals`, `Kings XI Punjab` → `Punjab Kings`, etc.)

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend framework | React 18 |
| Build tool | Vite 5 |
| Charts | Recharts |
| Data processing | Python 3 (pre-build script) |
| Styling | Inline styles with a shared design token system |
| Responsive layout | Custom `useResponsive` hook |
| Deployment | Netlify (static) |

No backend. No database. All data is pre-compiled into a single `stats.json` at build time — the app is entirely static.

---

## Project Structure

```
ipl-analytics-dashboard/
├── public/
│   └── _redirects          # Netlify SPA routing fix
├── src/
│   ├── data/
│   │   ├── constants.js    # Colors, team metadata, season list
│   │   └── stats.json      # Pre-compiled match data (142 KB)
│   ├── components/
│   │   ├── UI.jsx           # Shared components: Card, StatPill, BackBtn, etc.
│   │   ├── SeasonFilter.jsx # Reusable season range picker
│   │   ├── filterUtils.js   # Season aggregation helpers
│   │   └── useResponsive.js # Breakpoint hook for mobile/tablet/desktop
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Overview.jsx
│   │   ├── Teams.jsx        # Includes franchise deep-dive sub-view
│   │   ├── Batters.jsx
│   │   ├── Bowlers.jsx
│   │   ├── H2H.jsx
│   │   ├── PlayerSearch.jsx
│   │   └── Records.jsx
│   ├── App.jsx              # Page router + sticky nav with mobile hamburger
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

---

## Running Locally

```bash
git clone https://github.com/your-username/ipl-analytics-dashboard
cd ipl-analytics-dashboard
npm install
npm run dev
```

Open `http://localhost:5173`

---

## Deploying to Netlify

```bash
npm run build
```

Then drag the `dist/` folder onto [netlify.com/drop](https://app.netlify.com/drop), or connect the repo and set:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

The `public/_redirects` file handles client-side routing so page refreshes don't 404.

---

## Interesting Findings From the Data

- **Toss advantage is a myth** — winning the toss only converts to a win 51.6% of the time across 1,169 matches
- **SRH own the all-time highest scores** — 4 of the top 5 highest innings totals are theirs, all from 2024–25
- **Mumbai Indians** lead all-time wins (151) but **Gujarat Titans** have a comparable win rate in a fraction of the matches
- **Virat Kohli's 8,671 runs** are 1,623 ahead of the second-placed Rohit Sharma — a lead of nearly two full seasons' worth of runs
- **YS Chahal's 229 wickets** span three franchises — his numbers at each tell very different stories
- **LSG have beaten MI more often than not** (6–2) in their short head-to-head history

---

## License

MIT — data sourced from Cricsheet under their open data license.
