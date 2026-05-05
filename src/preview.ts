import type { GeneratedSlideshow, PreviewPayload } from './types.js';

export function createTelegramPreview(slideshow: GeneratedSlideshow, outputDir?: string): PreviewPayload {
  const imagePaths = slideshow.slides.map((slide) => {
    const file = `slide-${String(slide.index).padStart(2, '0')}.png`;
    return outputDir ? `${outputDir}/${file}` : file;
  });

  return {
    slideshowId: slideshow.id,
    niche: slideshow.targetNiche,
    title: slideshow.title,
    slideCount: slideshow.slides.length,
    imagePaths,
    caption: slideshow.caption,
    actions: ['approve', 'regenerate', 'edit', 'skip'],
  };
}
