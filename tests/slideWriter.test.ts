import { describe, expect, it } from 'vitest';
import { writeSlides } from '../src/slideWriter.js';
import { adaptFormat } from '../src/adapter.js';
import { seedFormats } from '../src/scout.js';

describe('writeSlides', () => {
  it('creates a 6-8 slide slideshow with correct shape', () => {
    const fmt = seedFormats.find(f => f.formatName === 'app-reveal')!;
    const ideas = adaptFormat(fmt, 'money-crypto');
    const slideshow = writeSlides(ideas[0]);

    expect(slideshow.slides.length).toBeGreaterThanOrEqual(6);
    expect(slideshow.slides.length).toBeLessThanOrEqual(8);
    expect(slideshow.targetNiche).toBe('money-crypto');
    expect(slideshow.title).toBeTruthy();
    expect(slideshow.caption).toBeTruthy();
    expect(slideshow.status).toBe('draft');
  });

  it('each slide has index, text, and visualPrompt', () => {
    const fmt = seedFormats.find(f => f.formatName === 'painful-warning')!;
    const ideas = adaptFormat(fmt, 'ai-productivity');
    const slideshow = writeSlides(ideas[0]);

    slideshow.slides.forEach((slide, i) => {
      expect(slide.index).toBe(i + 1);
      expect(slide.text).toBeTruthy();
      expect(slide.visualPrompt).toBeTruthy();
    });
  });

  it('first slide contains hook text', () => {
    const fmt = seedFormats.find(f => f.formatName === 'hidden-tools')!;
    const ideas = adaptFormat(fmt, 'money-crypto');
    const slideshow = writeSlides(ideas[0]);

    expect(slideshow.slides[0].text).toBe(ideas[0].hookText);
  });

  it('generates for both niches', () => {
    for (const niche of ['money-crypto', 'ai-productivity'] as const) {
      const fmt = seedFormats.find(f => f.formatName === 'app-reveal')!;
      const ideas = adaptFormat(fmt, niche);
      const slideshow = writeSlides(ideas[0]);
      expect(slideshow.targetNiche).toBe(niche);
      expect(slideshow.slides.length).toBeGreaterThanOrEqual(6);
    }
  });
});
