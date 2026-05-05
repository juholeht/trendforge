import type { ViralFormat } from './types.js';

export const seedFormats: ViralFormat[] = [
  {
    id: 'fmt-app-reveal',
    sourceUrl: 'https://x.com/gauravsbuilding/status/2040561967228915980',
    sourcePlatform: 'x',
    sourceCategory: 'app-showcase',
    views: 3_100_000,
    likes: 384_500,
    postedAt: '2026-04-15',
    formatName: 'app-reveal',
    hookType: 'relatable-then-reveal',
    psychologicalTriggers: ['curiosity', 'relatability', 'surprise'],
    slideCount: 7,
    structure: [
      'hook: relatable situation',
      'problem: frustration builds',
      'escalation: "and then I found this"',
      'reveal: show the tool/app',
      'demo: quick feature showcase',
      'proof: results or stats',
      'cta: "link in bio / save this"',
    ],
    portableTo: ['money-crypto', 'ai-productivity'],
    copyrightRisk: 'low',
  },
  {
    id: 'fmt-painful-warning',
    sourceUrl: '',
    sourcePlatform: 'manual',
    sourceCategory: 'numbered-warning',
    views: 0,
    likes: 0,
    postedAt: '2026-04-28',
    formatName: 'painful-warning',
    hookType: 'numbered-pain-points',
    psychologicalTriggers: ['loss-aversion', 'fear-of-missing-out', 'urgency'],
    slideCount: 6,
    structure: [
      'hook: "5 signs you\'re about to get wrecked"',
      'point-1: first painful warning',
      'point-2: second painful warning',
      'point-3: third painful warning',
      'point-4: fourth painful warning',
      'cta: "save this before it\'s too late"',
    ],
    portableTo: ['money-crypto', 'ai-productivity'],
    copyrightRisk: 'low',
  },
  {
    id: 'fmt-hidden-tools',
    sourceUrl: '',
    sourcePlatform: 'manual',
    sourceCategory: 'hidden-tools',
    views: 0,
    likes: 0,
    postedAt: '2026-04-28',
    formatName: 'hidden-tools',
    hookType: 'secret-knowledge-list',
    psychologicalTriggers: ['curiosity', 'exclusivity', 'fear-of-missing-out'],
    slideCount: 8,
    structure: [
      'hook: "tools nobody told you about"',
      'tool-1: name + what it does',
      'tool-2: name + what it does',
      'tool-3: name + what it does',
      'tool-4: name + what it does',
      'tool-5: name + what it does',
      'bonus: one unexpected use case',
      'cta: "which one are you trying first?"',
    ],
    portableTo: ['money-crypto', 'ai-productivity'],
    copyrightRisk: 'low',
  },
];

export function scoutFormats(query = ''): ViralFormat[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return seedFormats;

  return seedFormats.filter((fmt) =>
    [fmt.id, fmt.formatName, fmt.hookType, fmt.sourceCategory, ...fmt.psychologicalTriggers, ...fmt.structure]
      .join(' ')
      .toLowerCase()
      .includes(normalized),
  );
}

export function findFormatByName(name: string): ViralFormat | undefined {
  return seedFormats.find(
    (f) => f.formatName === name || f.id === name || f.id === `fmt-${name}`,
  );
}
