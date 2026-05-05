# TrendForge v0.1

Viral Slideshow Factory. Extract viral carousel formats, adapt to niches, render 9:16 PNG slides, prepare Telegram preview payloads.

## Setup

```bash
cd projects/trendforge
npm install
npx playwright install chromium
```

## CLI

### Scout — list seed viral formats
```bash
npm run scout
npm run scout -- app-reveal
```

### Generate — create and render a slideshow
```bash
npm run generate -- --niche money-crypto --format app-reveal
npm run generate -- --niche ai-productivity --format painful-warning
npm run generate -- --niche money-crypto --format hidden-tools
```

Output: `output/slideshows/<id>/slide-01.png` ... `slide-NN.png`

### Preview — Telegram payload JSON
```bash
npm run preview
npm run preview -- --id ss-1746100000000-fmt-app-reveal
```

Prints JSON with `imagePaths`, `caption`, and `actions` (approve/regenerate/edit/skip).

## Niches
- `money-crypto` — finance, crypto, trading content
- `ai-productivity` — AI tools, workflow optimization

## Formats
| Format | Hook | Slides |
|---|---|---|
| `app-reveal` | Relatable problem → surprise tool | 7 |
| `painful-warning` | Numbered pain points | 6 |
| `hidden-tools` | Secret knowledge list | 8 |

## Tests
```bash
npm test
npm run build
```

## Architecture
```
src/
  types.ts        — data models (ViralFormat, GeneratedSlideshow, Slide, PreviewPayload)
  scout.ts        — seed formats + search
  adapter.ts      — format → niche-specific ideas (2+ per format×niche)
  slideWriter.ts  — idea → 6-8 slide texts
  renderer.ts     — Playwright HTML→PNG (1080×1920)
  preview.ts      — Telegram preview payload generator
  db/jsonStore.ts — JSON file persistence
  index.ts        — CLI router
tests/
  adapter.test.ts, slideWriter.test.ts, preview.test.ts
```

## Next Steps
- [ ] Live X/Reddit search integration
- [ ] Image API for visual backgrounds (Unsplash/DALL-E)
- [ ] Telegram bot integration for preview + approve flow
- [ ] TikTok autoposting
- [ ] A/B test format performance tracking
