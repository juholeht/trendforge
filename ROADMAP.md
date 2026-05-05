# TrendForge — Roadmap & Ideas

## v0.1 (current) — MVP
- [x] Project scaffold (TS, Vitest, Playwright)
- [x] 3 seed viral formats (app-reveal, painful-warning, hidden-tools)
- [x] Format adapter: money-crypto + ai-productivity (2+ per niche)
- [x] Slide writer: 6-8 slides with niche-specific content
- [x] PNG renderer: 1080x1920, Playwright, gradient backgrounds
- [x] Telegram preview payload generator
- [x] JSON file store
- [x] 12/12 tests passing
- [x] GitHub repo: github.com/juholeht/trendforge

## v0.2 — Live Trend Scanning
- [ ] X/Twitter API integration: search viral carousel posts by engagement
- [ ] Reddit API integration: scan r/Entrepreneur, r/CryptoCurrency for viral formats
- [ ] Format auto-detection: analyze post structure → classify as format
- [ ] Engagement scoring: views/likes ratio → prioritize high-viral formats
- [ ] Rate limiting + caching to avoid API bans

## v0.3 — Smart Adaptation
- [ ] LLM-powered format analysis: extract hook type, structure, triggers from real posts
- [ ] Niche-specific tone adjustment (aggressive for crypto, professional for AI)
- [ ] A/B variant generation: 2-3 versions per format+niche combo
- [ ] Competitor tracking: what formats are working for similar accounts

## v0.4 — Visual Design
- [ ] Background image API (Unsplash/DALL-E) based on visualPrompt
- [ ] Template system: multiple visual themes per niche
- [ ] Brand kit support: custom colors, fonts, logos
- [ ] Typography optimization for readability on mobile

## v0.5 — Publishing Pipeline
- [ ] Telegram bot integration: preview → approve → post
- [ ] TikTok autoposting via API or automation
- [ ] Instagram Reels adaptation (different aspect ratio)
- [ ] Scheduling: queue posts for optimal engagement times
- [ ] Performance tracking: views/likes per format/niche

## v0.6 — Analytics & Learning
- [ ] Track which formats perform best per niche
- [ ] Auto-promote winning formats, demote losers
- [ ] Engagement prediction model
- [ ] Weekly performance report

## Ideas Bank
- Scrape viral LinkedIn carousels (different format than TikTok)
- "Format mixer": combine 2 viral formats into hybrid
- User-submitted URLs → auto-extract format → adapt
- Podcast clip → carousel transcription pipeline
- Collaborative format library (share formats between users)

## Architecture Decisions
- TypeScript only, no framework dependency
- Playwright for rendering (not Canvas — better typography)
- JSON store for MVP, SQLite for v0.3+
- All core logic as pure functions (testable)
- CLI-first, API layer later
