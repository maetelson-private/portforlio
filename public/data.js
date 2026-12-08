/* Content from maetelson-private.github.io/portforlio (2026-12-08). Edit here; the page renders from this file. */
window.SITE = {
  name: "Haneul Son",
  handle: "maetelson",
  email: "handsson@ewhain.net",
  links: [
    ["GitHub", "https://github.com/maetelson"],
    ["LinkedIn", "https://www.linkedin.com/in/%EC%86%90%ED%95%98%EB%8A%98-%E2%80%8E-47060032a"],
    ["Disquiet", "https://disquiet.io/@maetel/"]
  ],
  intro: "I'm Haneul Son, a Computer Science student at Ewha Womans University. I work across business strategy, investment due diligence, data analysis, design, and development, and when I plan something, I design it and build it myself to see if it holds up.",
  school: "Ewha Womans University · Computer Science and Engineering · Entrepreneurship (double major) · Venture Investment (micro-degree)"
};

/* Faceless stock footage from Pexels (free licence), one per main case. Local greyscale copies live in media/; src is the online fallback. */
window.CLIPS = {
  "hero":            { file: "pf-hero.mp4",    src: "https://videos.pexels.com/video-files/39561043/16858412_960_540_30fps.mp4", note: "Crosswalk from above" },
  "hyundai-fod":     { file: "pf-fod.mp4",     src: "https://videos.pexels.com/video-files/13850345/13850345-sd_960_540_30fps.mp4", note: "Dashboard as the engine starts" },
  "kidsning-esg-dd": { file: "pf-dd.mp4",      src: "https://videos.pexels.com/video-files/8479048/8479048-sd_960_540_25fps.mp4", note: "Calculator, magnifier and reports on a desk" },
  "polaris-office":  { file: "pf-polaris.mp4", src: "https://videos.pexels.com/video-files/12892438/12892438-sd_960_540_24fps.mp4", note: "Hands on a laptop keyboard" },
  "lotte-mart":      { file: "pf-lotte.mp4",   src: "https://videos.pexels.com/video-files/29068393/12563853_960_540_30fps.mp4", note: "Shopping cart down a supermarket aisle" },
  "knewit":          { file: "pf-knewit.mp4",  src: "https://videos.pexels.com/video-files/4794521/4794521-sd_960_506_25fps.mp4", note: "Pour-over coffee" },
  "zighang":         { file: "pf-zighang.mp4", src: "https://videos.pexels.com/video-files/14513394/14513394-sd_960_540_30fps.mp4", note: "Thumb scrolling a phone" },
  "niedu":           { file: "pf-niedu.mp4",   src: "https://videos.pexels.com/video-files/29906414/12837346_960_540_24fps.mp4", note: "Newspaper printing press" },
  "contact":         { file: "pf-contact.mp4", src: "https://videos.pexels.com/video-files/4184045/4184045-sd_960_540_25fps.mp4", note: "Rope on a concrete wall" }
};

window.FIELDS = [
  ["strategy", "Strategy"],
  ["investment", "Investment & DD"],
  ["data", "Data"],
  ["design", "Design"],
  ["development", "Development"]
];

window.PROJECTS = [
{
  slug: "hyundai-fod", year: 2026, title: "Hyundai Next FoD", fields: ["strategy","data","design"],
  line: "Mined 75,777 driver posts for the car features people would pay for, and showed that offering them in the car at the right moment beat listing them in a store",
  part: "Proposed mining driver posts instead of relying on surveys alone, and worked on everything from the crawl and analysis to pricing, UX, and the in-car test.",
  client: "DECK (Ewha business strategy society) self-run industry project on Hyundai Motor · team of 6",
  period: "2026.10 – 2026.11", role: "Data crawling · analysis, Research, Strategy · pricing, UX · mockups",
  tools: "Web crawling, LLM labeling, PMI · Louvain clustering, Survey, IDI, Wizard of Oz test",
  stat: ["549,416", "posts crawled into 77 driver needs"],
  problem: "Hyundai sells software features after purchase, known as Features on Demand (FoD), through its Blue Link store, but drivers have to go looking for them. In our survey of 349 drivers, only 23% had ever paid for one, mostly put off because it felt too complex (35%) or unnecessary (27%). 49.1% called car-feature subscriptions unfair, and about 40% only learned FoD existed after taking delivery. The question was how to offer a feature at the moment a driver needs it, instead of through a catalog.",
  did: [
    "Proposed analyzing what drivers already write online, and built the crawl, labeling, and scoring that turned 549,416 posts into 77 needs.",
    "Set the rules for cutting needs down to 10, and the pricing model for each feature.",
    "Designed the UX flows and mockups, ran the surveys and interviews, and designed the in-car test."
  ],
  decisions: [
    ["Find needs in what drivers already say", "Instead of only asking people which features they want, I proposed mining what drivers already write, then crawled 549,416 posts from driving communities, kept 75,777 valid ones, and grouped them into 23 driving situations and 77 needs. Each step had a pass rule: a theme had to score at least 5 out of 9 on volume, intensity, and fit with software features, and hold up in 60% of 200 resampled runs."],
    ["Cut the needs a paid feature shouldn't solve", "Of the 31 needs with high demand and commercial scores, 9 were complaints about features Hyundai already has, so they went to quality fixes instead of becoming new paid items. Another 12 needed new hardware, which software can't deliver. That left 10."],
    ["Price each feature the way people would use it", "The 10 needs were placed on two axes: relieving a pain or adding joy, and daily or special-day use. Interior theme packs are bought once to own, since 70% of drivers who decorate their car already buy aftermarket goods. Parking help is pay-per-use with an upgrade to a subscription. A beginner driving coach is a 7-day trial and then a short pass. Trip videos are sold per trip."],
    ["Offer features only when the car is stopped", "Suggestions appear at ignition, just before a tight parking move, or before switching off, never while driving. Interviewees were open to suggestions at those moments but saw them as a distraction on the road."]
  ],
  outcome: [
    "Six FoD concepts, each with its trigger moment, UX flow, pricing model, competitor comparison, and a three-phase roadmap",
    "Strategy survey (N=50): a concept counted as valid only if both need and intent to use scored 2.5 or more out of 4",
    "In-car test with 10 drivers in their own cars: for all six concepts, willingness to pay was higher when the car suggested the feature at the moment than when it was listed in the store (+0.4 to +1.6 on a 7-point scale)",
    "7 of 10 preferred suggestions while the car was stopped; the driving coach was the exception at 5 of 10",
    "Mockup interviews backed the pricing choices, such as buying theme packs outright and paying about ₩10,000 per trip for videos"
  ],
  limits: "70% of the posts came from one portal, so the scores are relative, and the survey and post rankings only partly agreed. Fit with software features reflects what drivers expect, not what Hyundai can actually build, and the in-car test was small, with no real purchases or usage data."
},
{
  slug: "kidsning-esg-dd", year: 2026, title: "Kidsning M&A ESG Due Diligence", fields: ["investment","strategy","data"],
  line: "Sell-side ESG due diligence on a parenting commerce company, showing that its risks were fixable gaps to price in rather than reasons to walk away",
  part: "Worked on every part of the diligence, from choosing the framework and designing the 62 indicators to valuation, the deal structure, and buyer fit.",
  client: "Ewha Womans University Entrepreneurship Interdisciplinary Major × Listing M&A Due Diligence Project · team of 6",
  period: "2026.03 – 2026.06", role: "ESG assessment framework design, Research · interviews, Value-up · buyer fit",
  tools: "KVIC Venture ESG, MSCI ESG Key Issues, SASB E-commerce, Materiality matrix, EV/GMV comparable deals, DLOM",
  stat: ["62", "indicators built from 64 frameworks scored"],
  problem: "Kidsning is a parenting commerce platform with a network of more than 750 sellers. It had just reached operating profit and was preparing a sale that could transfer up to full control. Before negotiations began, the question was how its non-financial risks would affect the price, the deal terms, and whether a deal would close at all.",
  did: [
    "Scored the 64 frameworks and chose KVIC, MSCI, and SASB as the base, cross-check, and industry anchor.",
    "Designed the 62 indicators and the risk scoring, and ran the management interviews that fed them.",
    "Argued for treating the risks as a discount on price rather than a deal-breaker, which set the direction for the valuation and the deal structure.",
    "Built the value-up and buyer-fit analysis."
  ],
  decisions: [
    ["Choose frameworks by deal fit, not by name", "I scored 64 ESG frameworks on fit with an M&A deal (×0.5), fit with an early-stage company (×0.3), and industry specificity (×0.2). KVIC Venture ESG became the base, MSCI the cross-check, and SASB E-commerce the industry anchor. B Corp was dropped as a certification rather than a deal tool, the UN SDGs because they don't measure anything, and ISMS-P was kept only as a privacy backup."],
    ["Fix what the base framework misses", "KVIC assumes a manufacturer, isn't linked to deal terms, and has nothing on platform risks. So I moved weight from E to S and G (20/40/40), added indicators for recommendation algorithms, seller screening, and seller settlement, and tagged every indicator with the deal term it would feed: a warranty, a closing condition, or a covenant. The 40 KVIC items became 62 indicators."],
    ["Value on GMV, not earnings", "Earnings were still too small for an EBITDA multiple to mean anything, and comparable vertical commerce deals are priced on GMV. I used comparable-deal GMV multiples, adjusted for ESG fixes and for the shares not being publicly traded."],
    ["Recommend a phased transfer of control", "Of four deal structures, partial stakes left the buyer unable to fix governance, and a shared arrangement blurred accountability. A flexible transfer of control, with an earn-out tied to the ESG grade and growth, gives the buyer control while the founder's know-how moves over in stages."]
  ],
  outcome: [
    "Grade C (conditional), with six key risks concentrated in child data, product safety, and seller protection",
    "None of the six were legal violations. All were missing documentation, measurement, or separation of duties, fixable within about six months after the deal",
    "Each risk was linked to a remediation cost, a timeline, a deal term, and its effect on the multiple, plus a six-month plan to move the grade from C to B",
    "Buyer fit: group-level ESG disclosure becomes mandatory in Korea in phases from 2028, so Kidsning's data governance lowers an acquirer's own disclosure risk"
  ],
  limits: "This was a preliminary diligence built on company-provided material and management interviews. Figures could change in a full diligence, and company financials and valuation figures are left out because the report is confidential."
},
{
  slug: "polaris-office", year: 2026, title: "Polaris Office × DECK", fields: ["strategy","data","design","development"],
  award: "Grand Prize (1st place), Polaris Office industry-academia project",
  line: "Found that people keep apps where their habits and saved work live, and built four Gen Z segment strategies around it, each testable in a working prototype",
  part: "Led the bottleneck-based segmentation, proposed showing the strategy as a working prototype, and designed and built it on my own.",
  client: "DECK (Ewha business strategy society) × Polaris Office industry-academia project · team of 5",
  period: "2026.05 – 2026.06", role: "PM, Service planning, Design, FE",
  tools: "React, TypeScript, Vite, Polaris UI, GitHub Pages",
  stat: ["95%", "fewer missed submission requirements in prototype tests"],
  problem: "Polaris Office covers the whole document workflow, but 88.4% of its users (n=129) only open and edit files in it, and 38.8% had used it before and stopped. Usage fell every time student and job-seeker document demand fell. The question was how to keep Gen Z using it through the year, not just at deadlines.",
  did: [
    "Proposed defining lock-in as routine plus saved work, and led splitting users by bottleneck instead of by age or school year.",
    "Proposed a working prototype when the plan was to present slides, then designed and built it alone in React and TypeScript.",
    "Designed and ran the before-and-after usability tests. The strategies for each group were worked out with the team."
  ],
  decisions: [
    ["Define lock-in as routine plus saved work", "In our survey, people kept apps out of daily habit (45.7%) or because their records lived there (32%), more often than for lack of a substitute (23.4%). So every strategy had to create either a repeat habit or work that builds up inside Polaris."],
    ["Segment by bottleneck, not by age or school year", "Pain scores across seven stages of document work varied sharply between users, so I proposed splitting them by tool maturity and bottleneck intensity into four groups, each tied to one business goal: retention, active use, paid conversion, or upsell."],
    ["Match feature depth to how involved each group is", "Light users get a low-effort inbox for outside files and links instead of advanced AI. Job seekers, who rated the final review stage 4.33 out of 5 for pain, get Final Room and a Career Path plan sold in terms that match hiring seasons. Heavy project users get collaboration and version features to upsell."],
    ["Show it as a prototype, not slides", "The plan was to present slides. I proposed a working prototype instead, built it alone on the Polaris UI design system, and tested each flow before and after the change."]
  ],
  outcome: [
    "Grand Prize (1st place), Polaris Office industry-academia project",
    "95% fewer missed submission requirements (Final Room)",
    "81% less drop-off during document work (Career Path)",
    "67% fewer screen switches during research (AI Research Board) and 67% less time checking feedback (Review Room)",
    "68% less time from making a graph to reusing it (Graph Builder)",
    "20 students and job seekers reviewed the final strategies; some said they would pay for Review Room before an important team presentation"
  ],
  limits: "The prototype tests were small and run by me, so the numbers show which flows worked better, not how the market would respond."
},
{
  slug: "persona-pipeline", year: 2026, title: "Persona Pipeline", fields: ["data","development","strategy"],
  line: "A research pipeline that keeps only the personas backed by verified evidence from public community data",
  client: "LOGUE capstone · Personal research engineering",
  period: "2026.04 – 2026.07", role: "Pipeline design, Data engineering, Research",
  tools: "Python 3.11, parquet, Rule + LLM labeling, Clustering, Quality gates, unittest",
  stat: ["3", "personas cleared for final use"],
  problem: "LLMs can produce convincing personas from weak evidence. Community data is noisy, full of duplicates, and varies in reliability by source. Even when two posts describe the same pain point, a Stack Overflow debugging thread and a Reddit complaint are not equally reliable as evidence.",
  did: [
    "Staged pipeline: collection, normalization, noise filter, relevance filter, episode building, rule/LLM labeling, axis discovery, clustering and scoring, quality gates, workbook output. Each stage can be rerun and its output traced.",
    "Quality gates: separate checks for coverage, source balance, source concentration, weak-source debt, and evidence for representative cases.",
    "Separate judgment levels: whether each persona is claimable, apart from whether the whole workbook is deck-ready."
  ],
  outcome: [
    "3 personas ready for final use, 1 open for conditional review",
    "Clusters without enough evidence were not promoted and kept for diagnostics only",
    "The workbook still has a source balance issue, so it was set at reviewable, not for presentations"
  ]
},
{
  slug: "lotte-mart", year: 2026, title: "Lotte Mart 3040 Pilot Store", fields: ["strategy","data","design"],
  award: "Grand Prize (1st place), Lotte Mart industry-academia project",
  line: "Reframed Lotte Mart's dwell-time goal as a decision-fatigue problem, and turned it into a meal-solution pilot store for working moms",
  part: "Led the research through to the concept: designed and analyzed the survey and interviews, found the fatigue insight the concept is built on, and designed the final deck.",
  client: "DECK (Ewha business strategy society) × Lotte Mart industry-academia project · team of 5",
  period: "2026.04 – 2026.05", role: "PM, Service planning, Design",
  tools: "Google Forms, IDI, Case Study, PowerPoint",
  stat: ["69.4%", "named deciding what to eat as the top pain"],
  problem: "Hypermarkets are the only retail channel still shrinking, and their share of retail sales has fallen below 10%. Lotte Mart asked us how to bring shoppers in more often and keep them in the store longer. In interviews, target customers couldn't name one reason to pick Lotte Mart over whichever store was closer.",
  did: [
    "Designed the survey (N=200) and 16 IDIs and analyzed the results. The finding that shoppers avoid tiring trips, not long ones, came out of my analysis and became the concept.",
    "Planned the pilot strategies for the two personas, and the order to roll them out on Lotte Mart's existing assets.",
    "Designed the final deck, and ran the team of five as PM."
  ],
  decisions: [
    ["Target women in their 30s and 40s with children", "Food is 31.1% of their household spending, 87.9% of them are the main food buyer at home, and this age group was where Lotte Mart trailed competitors the most."],
    ["Treat the brief as a fatigue problem, not a time-in-store problem", "Shoppers didn't avoid long trips; they avoided tiring ones. Deciding what to eat was the top pain (69.4% of the target group), and the decisions kept coming after that. So the concept became \"Drop the worry, keep the fun\": remove decisions instead of adding attractions."],
    ["Design for two kinds of tiredness", "Working moms judge by \"can I make this fast,\" so they get a shortcut route at the entrance. Stay-at-home moms judge by the right amount and no waste, so they get an open meal-kit zone in three portion sizes."],
    ["Build on what Lotte Mart already owns", "The ideas run through the weekly flyer, the Zetta app, existing shelf labels with NFC stickers, and the Daily Meal Solution store, so nothing needs a new system."]
  ],
  outcome: [
    "Grand Prize (1st place), Lotte Mart industry-academia project",
    "KPIs for every pilot at three levels: satisfaction, operations (QR scans, push open rate, time in store from Wi-Fi data), and sales (bundle purchase rate, coupon redemption)"
  ],
  limits: "The pilots weren't run in a store. Shopper reactions come from interviews, and every KPI is a target, not a measured result."
},
{
  slug: "logue", year: 2026, title: "LOGUE", fields: ["development","data","strategy"],
  line: "An AI service that connects data sources and analyzes them through conversation (Ewha Womans University 2026 capstone)",
  client: "Ewha Womans University Capstone Design",
  period: "2026.03 – 2026.06", role: "Planning, FE, API design",
  tools: "TypeScript, React, Swagger · OpenAPI, GitHub Actions, Codex · Claude review skills",
  stat: ["115", "pull requests opened to the main repo"],
  problem: "Set up the capstone team's GitHub organization and its FE, BE, AI, and docs repos, and opened 115 PRs to the main repo over the project.",
  did: [
    "FE architecture refactoring: moved code into feature layers and drew clear boundaries for shared components, the dataSource API, and the analysis chat hooks.",
    "API contract hardening: strengthened the analysis AI API contract and Swagger integration.",
    "Auth flow cleanup: separated the auth provider flows, consolidated the auth lifecycle policy, and fixed a 401 error on session restore.",
    "Refactoring backlog built from code scans and worked through PR by PR; added 2 AI skills for code review and refactoring to the team.",
    "AI analysis demo MVP built first in a separate repo and deployed to GitHub Pages to validate the direction."
  ]
},
{
  slug: "knewit", year: 2026, title: "KNEWIT", fields: ["development","strategy","design","data"],
  award: "Excellence Award, ICT/SW Women's Startup Competition",
  line: "A coffee subscription service for independent cafés, built on card payment data, so cafés win regulars without paying for ads up front and can finally see who comes back",
  part: "Did all of the planning, from owner research to the business model, and built the whole iOS app frontend.",
  client: "KNEWIT startup team · Capstone Design and Startup Project",
  period: "2026.03 – Present", role: "CEO, Planning, Design, FE",
  tools: "React Native, Expo Router, TypeScript, TanStack Query, Zustand, NativeWind, orval, Biome, Jest, Sentry, PostHog, Figma",
  stat: ["5,654", "café owner posts read, 40 owners interviewed"],
  problem: "69% of coffee shops are independent cafés, and regulars bring in close to half their sales. Owners pay for promotion up front: one Instagram reel costs ₩400,000 to ₩700,000, two to three and a half days of sales. 14 of 18 owners judged the result only by feel, and none knew in numbers whether an ad brought anyone back.",
  did: [
    "Planned the whole service: owner and customer research, problem definition, subscription model, and roadmap.",
    "Built the whole iOS app frontend in React Native (Expo) and TypeScript: card linking and onboarding, recommendations, friends, saved lists, and the subscription QR flow.",
    "Set up the frontend tooling: API client generated from OpenAPI with orval, Biome and Lefthook checks, Jest tests, Sentry and PostHog.",
    "Ran the team as CEO and presented at competitions."
  ],
  decisions: [
    ["Sell subscriptions, not ads", "KNEWIT charges cafés nothing up front. They sell 10-cup passes at 75% of the list price and 20-cup passes at 65% through the app, and KNEWIT takes 10% of each sale."],
    ["Use card payments as proof of a visit", "Linking a card records every return visit automatically, which gives owners the retention numbers none of them had, and lets the app recommend places from where people actually went."],
    ["Let people in before the data arrives", "Pulling 18 months of payments takes almost six minutes. People land on the home screen right after linking a card, see first results in about 70 seconds, and get a notification when the rest is in. Only place and date are kept, never the amount."],
    ["Explain every recommendation with a real visit", "42% of respondents wanted to know why a place was recommended. Each reason is a fact, like \"You've been here 9 times in the evening.\""]
  ],
  outcome: [
    "Excellence Award (3rd place), ICT/SW Women's Startup Competition",
    "Advanced in \"Startup for Everyone\" and selected for Ewha's ORDA Come-Up track",
    "100% of 442 real payments collected, first results in about 70 seconds",
    "87.1% of 587 Seoul store payments matched to a place, 93.2% of confirmed matches correct",
    "Return-visit recommendations hit 11.3% in a backtest, 1.74 times better than ranking by visit count"
  ],
  limits: "Subscription sales and re-subscription rates haven't been measured yet. The recommendation numbers come from backtests on past visits, not from live use."
},
{
  slug: "niedu", year: 2025, title: "NIEdu", fields: ["strategy"],
  award: "Grand Prize, UNIS Demo Day",
  line: "Found that young adults quit the news because it never adds up to understanding, and designed a learning flow that measurably sped up how fast testers grasped an issue",
  part: "As planning lead, framed the problem from 21 interviews, and designed the business model and the 34-person comparison test.",
  client: "UNIS (Ewha startup society)", period: "2025", role: "Planning lead, Research, BM",
  tools: "Interviews, comparison test, subscription BM",
  stat: ["30→18s", "time to grasp one issue across outlets"],
  problem: "People in their 20s and 30s read the news but often can't explain it, like why a war pushes up the price of gold. Summary newsletters and AI give a feeling of having read something without anything sticking.",
  did: [
    "Framed the problem as structuring, not reading, from the 21 interviews.",
    "Designed the subscription model and the comparison test with 34 people.",
    "Planned the features with the team of nine."
  ],
  decisions: [
    ["Treat it as a structuring problem, not a reading problem", "People quit at three points: finding news costs more than it's worth, missing background makes them stop halfway, and nothing tells them their knowledge is growing."],
    ["Pick one fix for each drop-off point", "Related articles are bundled into one issue, each issue separates facts from viewpoints, a three-level quiz makes people explain the issue, and a review calendar brings it back later."],
    ["Base the quiz on how memory works", "The three levels follow retrieval practice and spaced learning, so users recall and explain the issue instead of rereading a summary."],
    ["Link out instead of republishing", "Every issue links to the original articles. One-week free trial, then ₩5,000 a month."]
  ],
  outcome: [
    "Grand Prize (1st place), UNIS Demo Day · Top Prize, UNIS Mock Investment Competition",
    "Test with 34 people: time to grasp one issue 30 → 18 seconds",
    "Quiz and reasoning score 251 → 295; confidence in reading the news 3.1 → 4.7 out of 5"
  ],
  limits: "The test ran for one day, so it shows faster understanding but not whether people keep the habit."
},
{
  slug: "here-and-now", year: 2025, title: "here&now", fields: ["strategy"],
  line: "Traced untrustworthy date spots back to the market leader's business model, and designed a service whose own terms bring better venues in",
  part: "As planning lead, set the business model, the core features, and the go-to-market plan.",
  client: "KUSITMS cohort 32 meetup project · team of 8", period: "2025.08 – 2026.02", role: "Planning lead, Research, BM · GTM",
  tools: "User research, IA, BM, GTM, TAM-SAM-SOM",
  stat: ["₩50.4B", "SOM across 12,000 venues near universities"],
  problem: "78% of 18 interviewees found planning a date course stressful. Most place information is ads, and finding one good place doesn't lead to the next. Existing apps covered at most two of the five things couples needed.",
  did: [
    "Traced low venue quality to the market leader's terms, and designed our voucher and commission terms around it.",
    "Defined Explore, Archive, and Connecting and their information architecture.",
    "Planned the go-to-market and sized the market."
  ],
  decisions: [
    ["Fix venue quality through the business model", "The market leader asks for discounts of up to 50% and voucher contracts of up to ₩6M a year. Our terms: discounts capped at 20%, contracts at ₩3M, and a 30% commission, so better venues have a reason to join."],
    ["Build courses from couples' own experience", "Explore shows courses tagged by what people did at places they actually visited."],
    ["Make logging the reason to stay", "Archive and Connecting give couples a reason to come back after the first dates."],
    ["Start small, near universities", "Launch through campus communities and door-to-door venue sales, then grow through co-editing invites and rankings."]
  ],
  outcome: ["Live MVP demo at the KUSITMS cohort 32 demo day", "Market sized at TAM ₩1.07T, SAM ₩418B, SOM ₩50.4B"],
  limits: "Usage targets were set but weren't measured before the demo day."
},
{
  slug: "zighang", year: 2025, title: "Zighang Onboarding Personalization", fields: ["data","strategy"],
  award: "Excellence Award (2nd place), corporate project final presentation",
  line: "Reframed a 0.66% sign-up rate as a missing reason to sign up, and designed onboarding and recommendations that show their value before asking for data",
  part: "As PM, led the project from research to the final pitch: reframed the problem after the first test failed, and designed the recommendation and ranking logic.",
  client: "Corporate partner project (with Zighang)", period: "2025.08 – 2025.09", role: "PM, Service planning",
  tools: "Notion, FigJam, Figma, Maze, React, Spring Boot, Clova OCR, GPT API",
  stat: ["−92%", "AI cost per request after comparing LLMs"],
  problem: "Zighang grew to about 100,000 monthly job seekers. Personalization would fix its slowing search, but it needs user data, and only 0.66% of visitors signed up. Without sign-ups there's no personalization, and without personalization there's no reason to sign up.",
  did: [
    "Ran the interviews and the usability test, and reframed the problem after the memo hypothesis failed.",
    "Wrote the feature spec (about 50 items), including blurred previews and the onboarding flow.",
    "Designed the résumé-based recommendations and ranking weights, and compared LLMs to cut the cost per request by about 90%.",
    "Led the API discussions between frontend and backend, and presented the final result to Zighang."
  ],
  decisions: [
    ["Personalize instead of adding more content", "Users were already struggling to keep track of basic information. Personalization gave value right away and acted directly on sign-ups."],
    ["Drop the first hypothesis once it failed", "Users didn't know what to write in memos and said they'd just use Notion. The barrier wasn't sign-up itself; users had no clear reason to hand over their data."],
    ["Show the value before asking for it", "Logged-out users see a blurred preview of what they'd get next to a sign-up button, instead of hitting a wall."],
    ["Recommend from what users already have", "Recommendations are built from the cover letter and résumé and always show why a posting fits. Ranking weights clicks 0.5, bookmarks 0.3, views 0.2. Cost per request cut from $0.0055 to $0.00044."]
  ],
  outcome: ["Excellence Award (2nd place), corporate project final presentation", "Launch target: sign-up conversion from 0.66% to 1.5% or more"],
  limits: "Only the memo and early onboarding ideas were tested with users. The redesigned flows weren't measured after the project ended."
},
{
  slug: "uniconnect", year: 2025, title: "UNI:CONNECT", fields: ["design","strategy"],
  award: "Selected for Pre-Startup Package Pre-incubating Y-STAR",
  line: "A platform that turns student groups' yearly sponsorship scramble into a repeatable sampling channel for brands, starting with exam-season snack events",
  part: "Shaped the service model and handled partnerships, and owned the brand, UI/UX, and content.",
  client: "Startup team · UNIS Idea Startup Project · ORDA Come-up", period: "2025.07 – Present", role: "Branding, UI/UX, Content, Planning, FE",
  tools: "Figma, Branding, Instagram content, React",
  stat: ["36,407", "people reached with 18 student councils"],
  problem: "Our team had reached out to more than 500 companies and matched about 50 sponsorships. Every year the demand came back, but every year the process started from zero, and most deals were one-off.",
  did: [
    "Shaped the service model: running the whole sponsorship cycle, starting with exam-season snack events, and selling student group data brands can't buy elsewhere.",
    "Handled partnerships with brands and student groups.",
    "Owned the brand, the design system, UI/UX and service flows, and all Instagram content, and built the UI in React."
  ],
  decisions: [
    ["Own the whole cycle, not just the listing", "We handle the proposal, contract, school paperwork, and the result report, because the reset every year happened in exactly those steps."],
    ["Start with exam-season snack events", "The demand is fixed and comes back every semester."],
    ["Make it small enough for small brands", "A 50-person sampling package costs ₩50,000, and brands pay a 5 to 10% commission per deal."],
    ["Sell the data brands can't buy elsewhere", "Department, club, and interest context of a student group is first-party data that ad platforms don't have."]
  ],
  outcome: [
    "About 14,000 sponsored products delivered with 18 student councils across 4 universities and 3 companies, reaching 36,407 people",
    "Matching in under 48 hours instead of 2 weeks; sampling cost per person ₩1,000 instead of ₩5,000",
    "Selected for 2025 Pre-Startup Package Pre-incubating Y-STAR · Top Prize, UNIS Idea Startup Project"
  ]
},
{
  slug: "medimo", year: 2025, title: "Medimo", fields: ["design","strategy"],
  award: "Excellence Award, UNIS U-KATHON",
  line: "A platform that connects farms and veterinarians to manage livestock care in one place",
  client: "UNIS U-KATHON", period: "2025.07 (3-day hackathon)", role: "UI/UX, BI, IA · user flow, Planning",
  tools: "Figma, IA, User flow, Branding",
  problem: "Farms find it inefficient to request care and have no way to track treatment history or vaccinations. Veterinarians manage schedules by phone.",
  did: ["Defined the problem through interviews and research, then designed the IA and user flows.", "Emergency and routine care requests with real-time vet matching; automated treatment records; vaccination schedules with reminders.", "Designed the full UI/UX and the logo."],
  outcome: ["Excellence Award, UNIS U-KATHON"]
},
{
  slug: "unis-website", year: 2025, title: "UNIS Official Website", fields: ["development","design"],
  line: "Admin design and frontend for the official website of UNIS, Ewha Womans University's IT startup society",
  client: "UNIS web development task force", period: "2025.07 – 2025.08", role: "Planning, Design, FE",
  tools: "React, TypeScript, Vite, Tailwind CSS, React Router, shadcn/ui",
  did: ["Joined the web task force as planner and frontend developer. Split the site into public and admin pages, and owned the design and frontend of the admin side."]
},
{
  slug: "beautiflow", year: 2025, title: "BeautiFlow", fields: ["design"],
  line: "Booking and customer management tool for small beauty salons",
  client: "UMC Ewha chapter side project", period: "2025.03 – 2025.08", role: "UI/UX, BI · BX, Print",
  tools: "Figma, Design system, Branding",
  did: ["UI/UX for the booking and customer management flows", "Service BI and brand experience", "Printed promotional materials"],
  outcome: ["Launched the landing page", "Later led the next cohort of designers as design lead of the UMC Ewha chapter"]
},
{
  slug: "merry-claus", year: 2025, title: "Merry Claus Promotion and Marketing", fields: ["design"],
  line: "Orchestra concert planning, promotional content, Korean and English posters, and handout cards",
  client: "Merry Claus performance volunteer group, cohort 20", period: "2025", role: "Print design, Promotion and marketing PM, Concert planning",
  tools: "Poster, Print, Instagram Reels, Blog",
  did: ["Concert posters (Korean and English) and handout cards", "Instagram posts and reels, filming, blog writing, partnership proposals", "Managed the choir section and planned the concert"],
  outcome: ["Posters and cards for an audience of about 300"]
},
{
  slug: "musai", year: 2024, title: "MUSAI", fields: ["strategy","design"],
  line: "A brokerage service for renting and trying out musical instruments",
  client: "Startup project", period: "2024 – 2025", role: "PM / PO, Content design, MOU · IR, MVP",
  tools: "Figma, No-code, DB design",
  stat: ["−92%", "average rental price for a one-month rental"],
  problem: "Both the rental market and spending on cultural leisure were growing, but trying out and renting an instrument was still expensive and inconvenient.",
  did: ["Designed a service that brokers instrument rentals and trials.", "Signed contracts with 3 instrument shops and 3 band clubs at Hongik and Yonsei, and set up liability insurance with Hyundai Marine & Fire.", "Designed wireframes, IA, flowcharts, and card news; designed the DB and built the landing page with a no-code tool."],
  outcome: ["92% lower price on average (one-month rental)", "96% less time spent searching and renting", "100% of actual users said they would use it again"]
},
{
  slug: "gosari", year: 2024, title: "Gosari", fields: ["strategy"],
  line: "Business model for a space brokerage service built for older adults",
  client: "Hyundai Motor Chung Mong-Koo Foundation FutuRES College, cohort 3", period: "2024.07 – 2024.08", role: "Planning, BM design, IR",
  problem: "Could elderly welfare programs become sustainable businesses instead of one-off support?",
  did: ["Framed the service from a cultural and economic angle rather than a welfare one, and designed an intangible infrastructure with a different revenue model.", "Took part in every stage from problem definition to BM design and IR."]
}
];

window.EXPERIENCE = [
  ["2026.10 –", "KNEWIT (startup)", "Founder & CEO"],
  ["2026", "DECK, Ewha business strategy society", "Head of Research"],
  ["2025.09 – 2026.08", "UMC, Ewha chapter", "Design Lead"],
  ["2025.09 – 2025.12", "KUSITMS, 32nd cohort", "Product Planner"],
  ["2025.03 – 2025.08", "UMC, Ewha chapter · BeautiFlow", "Designer"],
  ["2025.02 – 2025.08", "Merry Claus performance volunteer group, cohort 20", "Concert planning, marketing PM"],
  ["2025", "UNIS, Ewha IT startup society", "Development, design and partnerships"],
  ["2024.09 – 2025.01", "CEOS, Sinchon IT startup club, 20th cohort", "Product Planner, Active Mentor"],
  ["2024.07 – 2024.08", "FutuRES College, Hyundai Motor Chung Mong-Koo Foundation", "Completed (cohort 3)"]
];

window.TOOLS = [
  ["Research & Strategy", "Notion, Google Forms, Google Sheets, Maze, PowerPoint, Excel"],
  ["Data", "Python, pandas, Apache Parquet, SQL"],
  ["Design", "Figma, FigJam"],
  ["Frontend", "TypeScript, React, Next.js, React Native · Expo, Vite, Tailwind CSS, TanStack Query, Zustand"],
  ["Backend & Infra", "Cloudflare Workers, D1 · R2, Hono, Zod, OpenAPI, Spring Boot, MySQL, Vercel, GitHub Actions"],
  ["Quality", "GitHub, Biome, Jest, Sentry, PostHog, Claude Code, Slack"]
];
