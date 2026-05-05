import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';
import type { GeneratedSlideshow, Slide } from './types.js';

export async function renderSlideshow(slideshow: GeneratedSlideshow, outputDir: string): Promise<string[]> {
  await mkdir(outputDir, { recursive: true });

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
  } catch (error) {
    throw new Error(`Playwright Chromium unavailable. Run "npx playwright install chromium". Cause: ${(error as Error).message}`);
  }

  const files: string[] = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    for (const slide of slideshow.slides) {
      await page.setContent(renderHtml(slide, slideshow), { waitUntil: 'load' });
      const file = join(outputDir, `slide-${String(slide.index).padStart(2, '0')}.png`);
      await page.screenshot({ path: file, fullPage: false });
      files.push(file);
    }
  } finally {
    await browser.close();
  }

  return files;
}

const NICE_COLORS: Record<string, { bg: string; accent: string }> = {
  'money-crypto': { bg: 'radial-gradient(circle at top left,#334155 0,#111827 42%,#030712 100%)', accent: '#fbbf24' },
  'ai-productivity': { bg: 'radial-gradient(circle at top right,#312e81 0,#1e1b4b 42%,#0c0a1d 100%)', accent: '#818cf8' },
};

function renderHtml(slide: Slide, slideshow: GeneratedSlideshow): string {
  const colors = NICE_COLORS[slideshow.targetNiche] ?? NICE_COLORS['money-crypto'];
  return `<!doctype html><html><head><meta charset="utf-8" />
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1920px;font-family:Inter,Arial,Helvetica,sans-serif;background:#07070a;color:#f7f7fb}
.card{height:1920px;padding:110px 90px;display:flex;flex-direction:column;justify-content:space-between;background:${colors.bg}}
.kicker{font-size:34px;letter-spacing:.16em;text-transform:uppercase;color:${colors.accent}}
.slide-text{font-size:62px;line-height:1.15;font-weight:700;margin-top:200px;color:#f1f5f9}
.caption{font-size:36px;line-height:1.3;color:#94a3b8;margin-top:60px}
.footer{display:flex;justify-content:space-between;font-size:30px;color:#64748b;border-top:1px solid #1e293b;padding-top:40px}
</style></head><body><main class="card">
<section>
<div class="kicker">${esc(slideshow.targetNiche)}</div>
<h1 class="slide-text">${esc(slide.text)}</h1>
<p class="caption">${esc(slideshow.caption)}</p>
</section>
<footer class="footer">
<span>${slide.index} / ${slideshow.slides.length}</span>
<span>TrendForge</span>
</footer>
</main></body></html>`;
}

function esc(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}
