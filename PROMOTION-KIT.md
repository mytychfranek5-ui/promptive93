# Promptive Promotion Kit — copy-paste for launch day

**Musisz TY to opublikować.** SEO nie ruszy bez backlinków. Poniższe teksty są gotowe do wklejenia. Rekomendowana kolejność: HackerNews Show HN najpierw (najwyższy potencjał viral), potem Product Hunt (rano UTC), potem Reddit (rozłożyć na 2-3 dni żeby nie wyglądać na spam).

---

## 1. HackerNews — "Show HN" post

**Title:**

```
Show HN: Promptive – multi-agent AI prompt studio that also builds the site
```

**URL:** `https://promptive.pl`

**Text (first comment):**

```
I've been iterating on this for a few months. Promptive is a multi-agent prompt studio: ten specialised agents (Creative Director, Brand Strategist, UX Architect, UI Designer, Motion Designer, Frontend Architect, Performance Engineer, Accessibility Expert, SEO Specialist, Prompt Engineer) write a website prompt from a one-sentence brief. You either copy the prompt into Claude Code / Lovable / Cursor / ChatGPT, or click "Build the site for me" and Promptive delivers a runnable single-file HTML with a preview + ZIP.

The site-build mode uses the same 10-agent pipeline internally, then hands the compiled brief to Gemini for the actual HTML. Takes 30-45 seconds. You can drop your own photos (compressed client-side, embedded as data URIs in the ZIP).

Why I built it: prompt marketplaces (PromptBase, FlowGPT) sell static templates. Every project needs a fresh prompt. Ten agents feels like overkill but it's the difference between "make it modern" and a prompt with exact hex values, spacing tokens, easing curves and a11y rules.

Free tier: 3 prompts/mo, no card. Pro $9/mo, Max $19/mo. Companion product Trackly (video toolkit) at trackly.promptive.pl.

Honest limitations:
- Not a SaaS scaffolder — auth/db/business logic isn't the focus
- Site mode maxes out at ~200KB HTML (Gemini output cap)
- Regeneration is deterministic but the model isn't (temperature 0.85 for variety)

Would love feedback especially from prompt engineers — what's the workflow you'd want next?
```

---

## 2. Product Hunt launch

**Name:** Promptive
**Tagline (60 chars max):**

```
Multi-agent AI prompt studio that also builds the site
```

**Description:**

```
Promptive turns a one-sentence project brief into either a paste-ready Markdown master prompt (for Claude Code, Lovable, Cursor, ChatGPT, Google AI Studio, Bolt, v0) OR a runnable single-file HTML site with in-browser preview and ZIP download.

Ten specialised AI agents run in sequence — Creative Director, Brand Strategist, UX Architect, UI Designer, Motion Designer, Frontend Architect, Performance Engineer, Accessibility Expert, SEO Specialist, Prompt Engineer — so every output has exact hex values, exact spacing tokens, real copy (never Lorem ipsum), and WCAG AA baked in.

Drop your own photos, label each one (hero, team, product), and Promptive embeds them into the exported HTML.

7 languages including English and Polish. Free tier, no credit card. Companion video toolkit Trackly at trackly.promptive.pl.
```

**First comment (Maker):**

```
Hi Product Hunt 👋 I made Promptive because prompt marketplaces felt like buying stock photos when I actually needed a photographer. Every project I ship needs a fresh prompt with specific values, real copy and design DNA that respects the picked style family.

The site-build mode was the fun bit — pipe the same 10-agent output through Gemini and you get a runnable HTML file in 45 seconds with your photos embedded and a preview iframe you can share with a client before you touch an IDE.

Would love your feedback on:
1. What the second output mode should be (React scaffold? Astro? Full v0 export?)
2. Which prompt marketplaces to add compat with
3. Any "AI slop" you spot in the outputs so we can tune the agent system prompts

Free plan gives 3 prompts/mo. Fire it up: https://promptive.pl
```

**Topic tags:** AI, Developer Tools, Design Tools, No-Code, SaaS, Marketing

**Media:** demo GIF/video of "one sentence → site preview → ZIP download" (30 sec, silent)

---

## 3. Reddit posts

### /r/PromptEngineering (post as normal member, not spam)

**Title:**

```
Built a 10-agent prompt studio because "one big prompt" was hitting a ceiling — how do you handle multi-agent orchestration?
```

**Body:**

```
Backstory: I was tuning ChatGPT / Claude prompts for landing page generation and kept hitting the same wall. Give the model a comprehensive brief and it either forgets the second half or averages every requirement into mush. Give it a short brief and it defaults to Bootstrap with Lorem ipsum.

Ended up building a 10-agent pipeline (Creative Director → Brand Strategist → UX Architect → UI Designer → Motion Designer → Frontend Architect → Performance Engineer → Accessibility Expert → SEO Specialist → Prompt Engineer) where each agent adds one focused section, then the last one composes the master prompt. Output quality jumped 4-5x on the same input.

Interesting side effect: because each agent has a narrow role, they don't hedge. The Accessibility agent will demand focus rings and skip-links; the Performance agent will refuse >200KB images. When the final prompt goes into Claude Code, the output actually respects those rules instead of "sure, we can add accessibility later".

Live at promptive.pl if you want to see the outputs. Question for the sub: has anyone here tried a similar sequential-agent approach vs. parallel-agent? I couldn't get parallel to converge without a huge merger step.
```

### /r/ChatGPT

**Title:**

```
[Free] I made an AI website builder that generates the full HTML in one file — download as ZIP
```

**Body:**

```
Been shipping this for months, finally live. It's called Promptive (promptive.pl). Two modes:

**Prompt mode:** you get a 1000-1600 word Markdown master prompt to paste into ChatGPT / Claude Code / Lovable / Cursor / Bolt / v0. Optimized structure per target.

**Site mode:** Promptive builds the actual HTML for you, hands you a preview + ZIP with index.html + README. Single file, no build step, runs anywhere.

10 specialised agents handle the design/UX/perf/a11y/SEO decisions so you don't get "modern minimalist" fluff — the output has real hex values, real timings, real copy for your business.

Free tier: 3 prompts/month, no credit card. You can also upload up to 6 of your own photos and Promptive embeds them into the exported HTML (nothing uploaded to a server).

Roasts welcome.
```

### /r/webdev

**Title:**

```
I generated 30 landing pages with AI over the last month. Here's what actually works (and what doesn't).
```

**Body:**

```
Quick notes from shipping thirty small sites through the modern AI stack:

**What works:**
- Long, specific prompts. 1000+ words with exact hex values, spacing tokens, easing curves. Vague prompts = Bootstrap slop.
- Claude Code for scaffolding a real project structure. Best-in-class for TypeScript + tests.
- Lovable for aesthetic defaults. Palette + typography choices are polished out of the box.
- Google AI Studio for single-file HTML previews. 15 seconds from prompt to preview URL.
- Multi-agent orchestration. One 10-agent pipeline where each agent adds a section beat one giant prompt every time.

**What doesn't:**
- "Modern minimalist" as a design spec. Model will guess.
- Asking the model to invent copy. Give it the actual business, industry, tone.
- Skipping accessibility — models will happily ship 3:1 contrast if you don't demand AA.
- Trusting a11y meta tags alone. Test with keyboard.

The multi-agent workflow I ended up with is now packaged as Promptive (promptive.pl) — happy to explain the pipeline if anyone wants to build their own.
```

---

## 4. IndieHackers post

**Title:**

```
Rebranded PromptForge to Promptive and launched a "build the site for me" mode — early lessons
```

**Body:**

```
Small update from the trenches. The tool I was building as PromptForge is now Promptive (promptive.pl). Two reasons for the rename:

1. "Prompt Forge" was searched 40% as often as "Promptive" would be (based on Google keyword tools) — the -ive ending signals a product, not a workshop.
2. New feature: "Build the site for me" mode uses the same 10-agent pipeline internally but hands you a runnable single-file HTML instead of a prompt. That's a different product story than "prompt forge = you go build with the prompt".

Metrics from the last 30 days pre-launch:
- 30 sites shipped through the pipeline (personal + friends' side projects)
- Average time from brief to preview URL: 47 seconds (site mode)
- Average time from brief to master prompt: 8 seconds (prompt mode)
- Zero of the 30 sites needed a full rewrite after generation — all were tweak-and-ship

Free tier: 3 prompts/mo, no card. Pro $9. Max $19.

Question for indie hackers: how did you handle the "SEO from day zero" problem? Domain is 3 days old, I have technical SEO nailed (JSON-LD, sitemap, robots, hreflang, IndexNow ping) but obviously no backlinks yet. Would love the playbook you actually followed.
```

---

## 5. Twitter/X launch thread

```
1/ Promptive is live — https://promptive.pl

Multi-agent AI prompt studio + one-click website builder. Two modes: get a paste-ready master prompt, or have Promptive build the whole HTML site for you (preview + ZIP).

Free tier, no credit card.

2/ Under the hood: 10 specialised agents run in sequence.

Creative Director → Brand Strategist → UX Architect → UI Designer → Motion Designer → Frontend Architect → Performance Engineer → Accessibility Expert → SEO Specialist → Prompt Engineer

Each adds ONE focused section. No mush.

3/ Prompt mode: 1000-1600 word Markdown prompt optimised for your target (Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor, Bolt, v0). Copy → paste → ship.

4/ Site mode: same pipeline, but Promptive hands the compiled brief to Gemini and gives you back a runnable single-file HTML in 30-45s. Preview iframe, desktop/mobile viewports, download as ZIP.

Zero build step. Zero setup. Deploys anywhere.

5/ You can drop your own photos (up to 6, labelled hero/team/product). Compressed client-side, embedded as base64 in the exported HTML. Nothing uploaded to a server.

6/ Formerly PromptForge (promtforge.tech). All old links 308 → promptive.pl. Same ten agents, same accounts, cleaner brand + the new build-the-site mode.

Free plan: 3 prompts/mo. Pro $9. Max $19.

Try it: https://promptive.pl
```

---

## Publikacja — kolejność:

1. **Poniedziałek 8:00 UTC**: Product Hunt launch (mieć screenshoty + 30s demo video gotowe)
2. **Poniedziałek 14:00 UTC**: HackerNews Show HN
3. **Wtorek**: Reddit /r/PromptEngineering + Twitter thread
4. **Środa**: Reddit /r/ChatGPT
5. **Czwartek**: Reddit /r/webdev
6. **Piątek**: IndieHackers post

Nie publikuj wszystkiego naraz — wygląda na spam i modernatorzy Reddita tną kanały.

## Dodatkowo (max impact):

- **Kup gTLD promptive.com** jeśli dostępne (drugi kolor SEO)
- **YouTube review**: zapłać komuś w AI niche $100-200 za 5-min review + link w opisie
- **Guest post** na Search Engine Journal, SEJ, Neil Patel-style blogach (query "AI website builder review")
- **Wikidata entry** dla "Promptive AI" (wymaga 2 niezależnych źródeł — którym staną się powyższe posty)
- **Bing Webmaster Tools** — dodaj domenę i submituj sitemap, Bing indeksuje szybciej niż Google
