---
title: KNEWIT
summary: A coffee subscription service for independent cafés, built on card payment data, so cafés win regulars without paying for ads up front and can finally see who comes back
period: 2026.03 ~ Present
sort: 202603
org: KNEWIT startup team · Capstone Design and Startup Project
primary: development
also: [strategy, design, data]
roles: [CEO, Planning, Design, FE]
mine: "Did all of the planning, from owner research to the business model, and built the whole iOS app frontend."
featured: true
award: Excellence Award, ICT/SW Women's Startup Competition · Round 2, Startup for Everyone
stack: [React Native, Expo Router, TypeScript, TanStack Query, Zustand, NativeWind, orval, Biome, Jest, Sentry, PostHog, Figma]
links:
  live: https://knewit-app.github.io/proto/
  repo: https://github.com/knewit-app/knewit-fe
  repoPrivate: true
  notion: https://u--x.notion.site/4000fb8090ab80bdbd83ec753adc5e0e
---

## Problem

69% of coffee shops are independent cafés, and regulars bring in close to half their sales. We read all 5,654 posts in a café owners' community and interviewed 40 owners around Ewha and Sinchon. Owners pay for promotion up front: one Instagram reel costs ₩400,000 to ₩700,000, two to three and a half days of sales. 14 of 18 owners judged the result only by feel, and none knew in numbers whether an ad brought anyone back. Stamp cards only reward people who already come, and the everyday cup goes to cheap chains on the way to work.

## What I did

- Planned the whole service: the owner and customer research, the problem definition, the subscription model, and the roadmap.
- Built the whole iOS app frontend in React Native (Expo) and TypeScript: card linking and onboarding, recommendations, friends, saved lists, and the subscription QR flow.
- Set up the frontend tooling: an API client generated from the backend's OpenAPI spec with orval, Biome and Lefthook checks, Jest tests, and Sentry and PostHog for errors and usage.
- Ran the team as CEO and presented at competitions.

## Key decisions

- **Sell subscriptions, not ads**  
  The promotion offers owners told us they had turned down were all rejected for the same reason: paid up front and impossible to verify. So KNEWIT charges cafés nothing up front. They sell 10-cup passes at 75% of the list price and 20-cup passes at 65% through the app, and KNEWIT takes 10% of each sale. The 20-cup pass is meant to win back the daily cup from cheap chains, whose biggest complaint is taste (41.4%).
- **Use card payments as proof of a visit**  
  Linking a card records every return visit automatically, which gives owners the retention numbers none of them had. It also lets the app recommend places from where people actually went instead of from reviews, which 69% of customers saw as too ad-driven. A subscription is offered only after 10 or more visits to the same café.
- **Let people in before the data arrives**  
  Pulling 18 months of payments takes almost six minutes. I designed the flow so people land on the home screen right after linking a card, see first results in about 70 seconds, and get a notification when the rest is in. Collection resumes from where it broke, stops after two wrong passwords before the card company locks the account at five, and keeps only the place and date, never the amount, because 4 of 8 interviewees worried about amounts showing.
- **Explain every recommendation with a real visit**  
  42% of survey respondents wanted to know why a place was recommended. Instead of star ratings or ad copy, each reason is a fact, like "You've been here 9 times in the evening" or "Saved but not visited yet." With few users at launch, recommendations come from the user's own history and public data about each place, not from similar users.

## Outcome

- Excellence Award (3rd place), ICT/SW Women's Startup Competition
- Advanced to round 1 of stage 2 in "Startup for Everyone" (₩2M in startup funding), and selected for Ewha's ORDA Come-Up track
- Tested on real card data
  - 100% of 442 real payments collected, first results in about 70 seconds
  - 87.1% of 587 Seoul store payments matched to a place, and 93.2% of confirmed matches correct (73.9% by name alone)
  - Return-visit recommendations hit 11.3% in a backtest on real visits, 1.74 times better than ranking by visit count
- Next: a closed beta on TestFlight, then a pilot with 10 cafés around Ewha and Sinchon

## Limits

Subscription sales and re-subscription rates haven't been measured yet; the pass prices will be set from the pilot. The recommendation numbers come from backtests on past visits, not from live use.
