---
title: Polaris Office × DECK
summary: Found that people keep apps where their habits and saved work live, and built four Gen Z segment strategies around it, each testable in a working prototype
period: 2026.05 ~ 2026.06
sort: 202605
org: DECK (Ewha business strategy society) × Polaris Office industry-academia project · team of 5
primary: strategy
also: [data, design, development]
roles: [PM, Service planning, Design, FE]
mine: "Led the bottleneck-based segmentation, proposed showing the strategy as a working prototype, and designed and built it on my own."
featured: true
award: Grand Prize (1st place), Polaris Office industry-academia project
stack: [React, TypeScript, Vite, Polaris UI, GitHub Pages]
links:
  live: https://maetelson.github.io/polaris/
  repo: https://github.com/maetelson/polaris
  notion: https://u--x.notion.site/4000fb8090ab806ea311cc60153a5a04
---

## Problem

Polaris Office covers the whole document workflow, but 88.4% of its users (n=129) only open and edit files in it, and 38.8% had used it before and stopped. Usage fell every time student and job-seeker document demand fell. The question was how to keep Gen Z using it through the year, not just at deadlines.

## What I did

- Proposed defining lock-in as routine plus saved work, and led splitting users by bottleneck instead of by age or school year.
- Proposed a working prototype when the plan was to present slides, then designed and built it alone in React and TypeScript.
- Designed and ran the before-and-after usability tests. The strategies for each group were worked out with the team.

## Key decisions

- <span class="call">My call</span> **Define lock-in as routine plus saved work**  
  In our survey, people kept apps out of daily habit (45.7%) or because their records lived there (32%), more often than for lack of a substitute (23.4%). So every strategy had to create either a repeat habit or work that builds up inside Polaris.
- <span class="call">My call</span> **Segment by bottleneck, not by age or school year**  
  Pain scores across seven stages of document work varied sharply between users, so I proposed splitting them by tool maturity and bottleneck intensity into four groups, and we tied each group to one business goal: retention, active use, paid conversion, or upsell.
- **Match feature depth to how involved each group is**  
  Light users, 35% of whom had already left, get a low-effort inbox for outside files and links instead of advanced AI. Job seekers, 63% of whom had used Polaris and left, rated the final review stage 4.33 out of 5 for pain, so they get Final Room, a pre-submission check, and a Career Path plan sold in one- and three-month terms that match hiring seasons. Heavy project users already know Polaris (97.4%), so they get collaboration and version features to upsell.
- <span class="call">My call</span> **Show it as a prototype, not slides**  
  The plan was to present slides. I proposed a working prototype instead, built it alone on the Polaris UI design system, and tested each flow before and after the change.

## Outcome

- Grand Prize (1st place), Polaris Office industry-academia project
- Prototype tests, before vs after
  - 95% fewer missed submission requirements (Final Room)
  - 81% less drop-off during document work (Career Path)
  - 67% fewer screen switches during research (AI Research Board)
  - 67% less time checking feedback (Review Room)
  - 68% less time from making a graph to reusing it (Graph Builder)
  - 36% less time switching analysis combinations (Survey Matrix)
  - 30% less time finding tasks (Keep to Polaris)
- 20 students and job seekers reviewed the final strategies. Some said they would pay for Review Room before an important team presentation.

## Limits

The prototype tests were small and run by me, so the numbers show which flows worked better, not how the market would respond.
