import type { AdaptedIdea } from './adapter.js';
import type { GeneratedSlideshow, Slide } from './types.js';

const MIN_SLIDES = 6;
const MAX_SLIDES = 8;

interface SlideTemplate {
  text: string;
  visualPrompt: string;
}

function buildTemplates(idea: AdaptedIdea): SlideTemplate[] {
  if (idea.targetNiche === 'money-crypto') {
    return buildCryptoTemplates(idea);
  }
  return buildAiTemplates(idea);
}

function buildCryptoTemplates(idea: AdaptedIdea): SlideTemplate[] {
  const title = idea.title;
  return [
    { text: idea.hookText, visualPrompt: `Dark moody background, bold hook text "${title}"` },
    { text: `Most people see ${title.toLowerCase()} and think "not me." That's exactly the problem.`, visualPrompt: 'Abstract data visualization, warning colors red/amber' },
    { text: 'Sign #1: The narrative sounds too clean. If the thesis fits in a tweet, it\'s probably not the full picture.', visualPrompt: 'Split screen: clean narrative vs messy reality' },
    { text: 'Sign #2: Volume is up but price isn\'t moving. Someone is absorbing sells. It\'s not you.', visualPrompt: 'Chart with divergence highlighted, volume bars' },
    { text: 'Sign #3: The team is doing more marketing than building. Check the GitHub, not the X timeline.', visualPrompt: 'Code commit graph vs tweet frequency comparison' },
    { text: 'The move: verify, don\'t trust. Build your own checklist before the next entry.', visualPrompt: 'Checklist graphic, dark background, neon green accents' },
    { text: `Save this. Next time someone shills you a "can't miss" play — come back and check.`, visualPrompt: 'Bookmark icon, "save this" call to action' },
  ];
}

function buildAiTemplates(idea: AdaptedIdea): SlideTemplate[] {
  const title = idea.title;
  return [
    { text: idea.hookText, visualPrompt: `Sleek dark tech background, bold hook text "${title}"` },
    { text: `I was skeptical too. But after testing ${title.toLowerCase()} for 30 days, the results speak.`, visualPrompt: 'Before/after comparison, clean minimal design' },
    { text: 'Step 1: Stop treating AI like a search engine. It\'s a co-pilot, not Google 2.0.', visualPrompt: 'AI interface mockup, productivity dashboard' },
    { text: 'Step 2: Create one reusable prompt template for your most repetitive task. This alone saves 2+ hours/week.', visualPrompt: 'Prompt template graphic, time-saving visual' },
    { text: 'Step 3: Chain your tools. Don\'t use AI in isolation — connect it to your existing workflow.', visualPrompt: 'Connected tools diagram, automation flow' },
    { text: 'The result: more output, less busywork. Not because you work harder, but because the system works smarter.', visualPrompt: 'Results dashboard, productivity metrics' },
    { text: `Save this and try one step tomorrow. Your future self will notice the difference.`, visualPrompt: 'Bookmark icon, "save this" call to action' },
  ];
}

export function writeSlides(idea: AdaptedIdea): GeneratedSlideshow {
  const templates = buildTemplates(idea).slice(0, MAX_SLIDES);

  while (templates.length < MIN_SLIDES) {
    templates.push({
      text: `Key insight ${templates.length + 1}: the pattern is clear when you step back.`,
      visualPrompt: `Abstract insight graphic, slide ${templates.length + 1}`,
    });
  }

  const slides: Slide[] = templates.map((t, i) => ({
    index: i + 1,
    text: t.text,
    visualPrompt: t.visualPrompt,
  }));

  return {
    id: `ss-${Date.now()}-${idea.formatId}`,
    formatId: idea.formatId,
    targetNiche: idea.targetNiche,
    title: idea.title,
    slides,
    caption: idea.caption,
    status: 'draft',
  };
}
