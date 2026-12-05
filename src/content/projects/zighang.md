---
title: Zighang Onboarding Personalization
summary: Reframed a 0.66% sign-up rate as a missing reason to sign up, and designed onboarding and recommendations that show their value before asking for data
period: 2025.08 ~ 2025.09
sort: 202508
org: Corporate partner project (with Zighang)
primary: data
also: [strategy]
roles: [PM, Service planning]
mine: "As PM, led the project from research to the final pitch: reframed the problem after the first test failed, and designed the recommendation and ranking logic."
award: Excellence Award (2nd place), corporate project final presentation
stack: [Notion, FigJam, Figma, Maze, React, Spring Boot, Clova OCR, GPT API]
links:
  notion: https://u--x.notion.site/2970fb8090ab800595c4ea592053a48f
---

## Problem

Zighang grew to about 100,000 monthly job seekers by gathering postings from other sites. As it grew to 100,000 postings, its core promise of fast search started to break down. Personalization would fix that, but it needs user data, and Zighang doesn't force sign-up: only 0.66% of visitors signed up. Without sign-ups there's no personalization, and without personalization there's no reason to sign up.

## What I did

- Ran the interviews and the usability test, and reframed the problem after the memo hypothesis failed.
- Wrote the feature spec (about 50 items), including the blurred previews and the onboarding flow.
- Designed the résumé-based recommendations and the ranking weights, and compared LLMs to cut the cost per request by about 90%.
- Led the API discussions between frontend and backend, and presented the final result to Zighang.

## Key decisions

- **Personalize instead of adding more content**  
  Missing qualitative information, like team mood and honest reviews, was the most common complaint in 15 interviews. But users were already struggling to keep track of basic information, and more subjective content would add to that. Personalization gave value right away for little effort and acted directly on sign-ups.
- **Drop the first hypothesis once it failed**  
  We assumed a memo feature would make people sign up to save their notes. In the usability test, users didn't know what to write and said they'd just use Notion, and even a three-question onboarding lost people to small UI friction. The barrier wasn't sign-up itself; users had no clear reason to hand over their data.
- **Show the value before asking for it**  
  Logged-out users see a blurred preview of what they'd get, like the top-3 ranking or sample interview questions, next to a sign-up button, instead of hitting a wall.
- **Recommend from what users already have**  
  Filters only match surface conditions, but job seekers already have a cover letter and résumé. Recommendations are built from those and always show why a posting fits. The real-time ranking weights apply clicks highest (0.5, against 0.3 for bookmarks and 0.2 for views) because they show the strongest intent and are the hardest to game. To keep the AI part affordable, I compared LLMs and cut the cost per request from $0.0055 to $0.00044.

## Outcome

- Excellence Award (2nd place), corporate project final presentation
- Target set for launch: sign-up conversion from 0.66% to 1.5% or more with résumé-based recommendations

## Limits

Only the memo and early onboarding ideas were tested with users. The redesigned flows and the conversion target weren't measured after the project ended.
