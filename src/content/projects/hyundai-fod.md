---
title: Hyundai Next FoD
summary: Mined 75,777 driver posts for the car features people would pay for, and showed that offering them in the car at the right moment beat listing them in a store
period: 2026.10 ~ 2026.11
sort: 202610
org: DECK (Ewha business strategy society) self-run industry project on Hyundai Motor · team of 6
primary: strategy
also: [data, design]
roles: [Data crawling · analysis, Research, Strategy · pricing, UX · mockups]
mine: "Proposed mining driver posts instead of relying on surveys alone, and worked on everything from the crawl and analysis to pricing, UX, and the in-car test."
stack: [Web crawling, LLM labeling, PMI · Louvain clustering, Survey, IDI, Wizard of Oz test]
---

## Problem

Hyundai sells software features after purchase, known as Features on Demand (FoD), through its Blue Link store, but drivers have to go looking for them. In our survey of 349 drivers, only 23% had ever paid for one, mostly put off because it felt too complex (35%) or unnecessary (27%). 49.1% called car-feature subscriptions unfair, and about 40% only learned FoD existed after taking delivery. The question was how to offer a feature at the moment a driver needs it, instead of through a catalog.

## What I did

- Proposed analyzing what drivers already write online, and built the crawl, labeling, and scoring that turned 549,416 posts into 77 needs.
- Set the rules for cutting needs down to 10, and the pricing model for each feature.
- Designed the UX flows and mockups, ran the surveys and interviews, and designed the in-car test.

## Key decisions

- **Find needs in what drivers already say**  
  Instead of only asking people which features they want, I proposed mining what drivers already write, then crawled 549,416 posts from driving communities, kept 75,777 valid ones, and grouped them into 23 driving situations and 77 needs. Each step had a pass rule: a theme had to score at least 5 out of 9 on volume, intensity, and fit with software features, and hold up in 60% of 200 resampled runs.
- **Cut the needs a paid feature shouldn't solve**  
  Of the 31 needs with high demand and commercial scores, 9 were complaints about features Hyundai already has, so they went to quality fixes instead of becoming new paid items. Another 12 needed new hardware, which software can't deliver. That left 10.
- **Price each feature the way people would use it**  
  The 10 needs were placed on two axes: relieving a pain or adding joy, and daily or special-day use. Interior theme packs are bought once to own, since 70% of drivers who decorate their car already buy aftermarket goods. Parking help is pay-per-use with an upgrade to a subscription, because the parking group was the most price-sensitive. A beginner driving coach is a 7-day trial and then a short pass, because beginners only pay while they're learning. Trip videos are sold per trip.
- **Offer features only when the car is stopped**  
  Suggestions appear at ignition, just before a tight parking move, or before switching off, never while driving. Interviewees were open to suggestions at those moments but saw them as a distraction on the road.

## Outcome

- Six FoD concepts, each with its trigger moment, UX flow, pricing model, competitor comparison, and a three-phase roadmap
- Strategy survey (N=50): a concept counted as valid only if both need and intent to use scored 2.5 or more out of 4
- In-car test with 10 drivers in their own cars: for all six concepts, willingness to pay was higher when the car suggested the feature at the moment than when it was listed in the store (+0.4 to +1.6 on a 7-point scale)
  - 7 of 10 preferred suggestions while the car was stopped, and 2 wanted a way to turn them off
  - The driving coach was the exception: only 5 of 10 preferred the in-car suggestion
- Mockup interviews backed the pricing choices, such as buying theme packs outright and paying about ₩10,000 per trip for videos

## Limits

70% of the posts came from one portal, so the scores are relative, and the survey and post rankings only partly agreed. Fit with software features reflects what drivers expect, not what Hyundai can actually build, and the in-car test was small, with no real purchases or usage data.
