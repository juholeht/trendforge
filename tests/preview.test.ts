import { describe, expect, it } from 'vitest';
import { createTelegramPreview } from '../src/preview.js';
import type { GeneratedSlideshow } from '../src/types.js';

const mockSlideshow: GeneratedSlideshow = {
  id: 'ss-demo-001',
  formatId: 'fmt-app-reveal',
  targetNiche: 'money-crypto',
  title: '5 signs this altcoin is exit liquidity',
  slides: [
    { index: 1, text: 'Hook text', visualPrompt: 'bg1' },
    { index: 2, text: 'Point 1', visualPrompt: 'bg2' },
    { index: 3, text: 'Point 2', visualPrompt: 'bg3' },
  ],
  caption: 'Before you ape into the next gem — read this.',
  status: 'draft',
};

describe('createTelegramPreview', () => {
  it('produces correct payload shape', () => {
    const payload = createTelegramPreview(mockSlideshow, 'output/slideshows/ss-demo-001');

    expect(payload.slideshowId).toBe('ss-demo-001');
    expect(payload.niche).toBe('money-crypto');
    expect(payload.title).toContain('altcoin');
    expect(payload.slideCount).toBe(3);
    expect(payload.caption).toBeTruthy();
    expect(payload.actions).toEqual(['approve', 'regenerate', 'edit', 'skip']);
  });

  it('lists correct image paths', () => {
    const payload = createTelegramPreview(mockSlideshow, 'output/slideshows/ss-demo-001');

    expect(payload.imagePaths).toEqual([
      'output/slideshows/ss-demo-001/slide-01.png',
      'output/slideshows/ss-demo-001/slide-02.png',
      'output/slideshows/ss-demo-001/slide-03.png',
    ]);
  });

  it('works without outputDir', () => {
    const payload = createTelegramPreview(mockSlideshow);

    expect(payload.imagePaths[0]).toBe('slide-01.png');
  });
});
