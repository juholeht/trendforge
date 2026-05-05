import { describe, expect, it } from 'vitest';
import { adaptFormat, getIdeasForNiche } from '../src/adapter.js';
import { seedFormats } from '../src/scout.js';
import type { Niche } from '../src/types.js';

describe('adaptFormat', () => {
  it('returns at least 2 ideas per niche for app-reveal', () => {
    const fmt = seedFormats.find(f => f.formatName === 'app-reveal')!;
    for (const niche of ['money-crypto', 'ai-productivity'] as Niche[]) {
      const ideas = adaptFormat(fmt, niche);
      expect(ideas.length).toBeGreaterThanOrEqual(2);
      ideas.forEach(idea => {
        expect(idea.targetNiche).toBe(niche);
        expect(idea.title).toBeTruthy();
        expect(idea.caption).toBeTruthy();
      });
    }
  });

  it('returns at least 2 ideas per niche for painful-warning', () => {
    const fmt = seedFormats.find(f => f.formatName === 'painful-warning')!;
    for (const niche of ['money-crypto', 'ai-productivity'] as Niche[]) {
      const ideas = adaptFormat(fmt, niche);
      expect(ideas.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('returns at least 2 ideas per niche for hidden-tools', () => {
    const fmt = seedFormats.find(f => f.formatName === 'hidden-tools')!;
    for (const niche of ['money-crypto', 'ai-productivity'] as Niche[]) {
      const ideas = adaptFormat(fmt, niche);
      expect(ideas.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('returns empty for non-portable niche', () => {
    const fmt = { ...seedFormats[0], portableTo: ['ai-productivity'] as Niche[] };
    const ideas = adaptFormat(fmt, 'money-crypto');
    expect(ideas).toEqual([]);
  });
});

describe('getIdeasForNiche', () => {
  it('returns all ideas for a niche', () => {
    const money = getIdeasForNiche('money-crypto');
    const ai = getIdeasForNiche('ai-productivity');
    expect(money.length).toBeGreaterThanOrEqual(6);
    expect(ai.length).toBeGreaterThanOrEqual(6);
  });
});
