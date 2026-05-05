import { resolve } from 'node:path';
import { adaptFormat } from './adapter.js';
import { JsonStore } from './db/jsonStore.js';
import { createTelegramPreview } from './preview.js';
import { renderSlideshow } from './renderer.js';
import { findFormatByName, scoutFormats, seedFormats } from './scout.js';
import { writeSlides } from './slideWriter.js';
import type { Niche } from './types.js';

const store = new JsonStore(resolve('data/store.json'));

async function main(args: string[]): Promise<void> {
  const [command, ...rest] = args;

  if (command === 'scout') {
    const formats = scoutFormats(rest.join(' '));
    await store.saveFormats(formats.length ? formats : seedFormats);
    console.log(JSON.stringify(formats, null, 2));
    return;
  }

  if (command === 'generate') {
    const niche = (readFlag(rest, '--niche') ?? 'money-crypto') as Niche;
    const formatName = readFlag(rest, '--format') ?? 'app-reveal';
    const format = findFormatByName(formatName);
    if (!format) throw new Error(`Format "${formatName}" not found. Available: ${seedFormats.map(f => f.formatName).join(', ')}`);

    const ideas = adaptFormat(format, niche);
    if (!ideas.length) throw new Error(`No ideas for format "${formatName}" in niche "${niche}".`);

    const idea = ideas[0];
    const slideshow = writeSlides(idea);
    const outputDir = resolve('output/slideshows', slideshow.id);
    const rendered = await renderSlideshow(slideshow, outputDir);

    slideshow.status = 'rendered';
    await store.addSlideshow(slideshow);

    console.log(JSON.stringify({ slideshow, rendered, outputDir }, null, 2));
    return;
  }

  if (command === 'preview') {
    const id = readFlag(rest, '--id');
    const slideshow = id
      ? await store.getSlideshowById(id)
      : await store.getLatestSlideshow();
    if (!slideshow) throw new Error('No slideshow found. Run generate first.');

    const outputDir = resolve('output/slideshows', slideshow.id);
    const payload = createTelegramPreview(slideshow, outputDir);
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log('Usage: trendforge <scout|generate|preview> [--niche value] [--format value] [--id value]');
}

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  return args[index + 1];
}

main(process.argv.slice(2)).catch((error) => {
  console.error((error as Error).message);
  process.exitCode = 1;
});
