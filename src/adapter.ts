import type { Niche, ViralFormat } from './types.js';

export interface AdaptedIdea {
  formatId: string;
  targetNiche: Niche;
  title: string;
  caption: string;
  hookText: string;
}

const MONEY_CRYPTO_IDEAS: Record<string, AdaptedIdea[]> = {
  'app-reveal': [
    {
      formatId: 'fmt-app-reveal',
      targetNiche: 'money-crypto',
      title: '5 signs this altcoin is exit liquidity',
      caption: 'Before you ape into the next "100x gem" — read this thread. Your portfolio will thank you.',
      hookText: 'I watched 4 portfolios get wiped this month. All had the same 5 red flags.',
    },
    {
      formatId: 'fmt-app-reveal',
      targetNiche: 'money-crypto',
      title: "Things I'd never buy after surviving 2021",
      caption: 'Lesson cost: 6 figures. You get them for free.',
      hookText: "After losing everything in the crash, here's what I swore I'd never touch again.",
    },
  ],
  'painful-warning': [
    {
      formatId: 'fmt-painful-warning',
      targetNiche: 'money-crypto',
      title: '5 painful lessons from my worst trades',
      caption: 'Every single one of these cost me real money. Learn from my mistakes.',
      hookText: 'Sign #1 that your trade is already dead: you\'re explaining your thesis to strangers on X.',
    },
    {
      formatId: 'fmt-painful-warning',
      targetNiche: 'money-crypto',
      title: '7 crypto habits that keep you broke',
      caption: 'Stop doing these immediately. Your future self will thank you.',
      hookText: "If you're doing 3 or more of these, you're the exit liquidity.",
    },
  ],
  'hidden-tools': [
    {
      formatId: 'fmt-hidden-tools',
      targetNiche: 'money-crypto',
      title: '5 free tools that gave me an unfair edge in crypto',
      caption: 'Nobody talks about these. All free. All powerful.',
      hookText: "I stopped paying for premium tools when I found these 5 free alternatives.",
    },
    {
      formatId: 'fmt-hidden-tools',
      targetNiche: 'money-crypto',
      title: '6 on-chain signals most traders ignore',
      caption: 'These signals predicted every major move this year.',
      hookText: "While everyone stares at charts, smart money watches these 6 things.",
    },
  ],
};

const AI_PRODUCTIVITY_IDEAS: Record<string, AdaptedIdea[]> = {
  'app-reveal': [
    {
      formatId: 'fmt-app-reveal',
      targetNiche: 'ai-productivity',
      title: '5 AI tools that feel illegal to know about',
      caption: 'Each one replaced a paid app I was using. #3 is genuinely unfair.',
      hookText: "I replaced 4 subscriptions with free AI tools. Here's the ones that actually work.",
    },
    {
      formatId: 'fmt-app-reveal',
      targetNiche: 'ai-productivity',
      title: 'This workflow replaced 3 subscriptions',
      caption: 'One free setup. Three tools gone. $47/month saved.',
      hookText: "My friend showed me this workflow and I cancelled 3 subscriptions the same day.",
    },
  ],
  'painful-warning': [
    {
      formatId: 'fmt-painful-warning',
      targetNiche: 'ai-productivity',
      title: '5 ways you\'re using AI wrong (and wasting hours)',
      caption: 'Stop doing these. Your productivity depends on it.',
      hookText: "You're not lazy — your AI workflow is just broken. Here are 5 signs.",
    },
    {
      formatId: 'fmt-painful-warning',
      targetNiche: 'ai-productivity',
      title: '7 productivity traps that AI makes worse',
      caption: 'AI should save you time, not create more work.',
      hookText: "If you're spending more time prompting than doing, you're in trap #1.",
    },
  ],
  'hidden-tools': [
    {
      formatId: 'fmt-hidden-tools',
      targetNiche: 'ai-productivity',
      title: '6 AI tools your competitors hope you never find',
      caption: 'I tested 50+ tools. These 6 actually deliver.',
      hookText: "I've spent 200+ hours testing AI tools. These 6 are the only ones I kept.",
    },
    {
      formatId: 'fmt-hidden-tools',
      targetNiche: 'ai-productivity',
      title: '5 hidden AI features in apps you already use',
      caption: 'No new installs needed. You\'re sitting on gold.',
      hookText: "You already have these apps. You just don't know about the AI features buried inside.",
    },
  ],
};

const NICHE_IDEAS: Record<Niche, Record<string, AdaptedIdea[]>> = {
  'money-crypto': MONEY_CRYPTO_IDEAS,
  'ai-productivity': AI_PRODUCTIVITY_IDEAS,
};

export function adaptFormat(format: ViralFormat, niche: Niche): AdaptedIdea[] {
  if (!format.portableTo.includes(niche)) return [];

  const ideas = NICHE_IDEAS[niche][format.formatName];
  return ideas ?? [];
}

export function getIdeasForNiche(niche: Niche): AdaptedIdea[] {
  const all = NICHE_IDEAS[niche];
  return Object.values(all).flat();
}
