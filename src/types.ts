export type Platform = 'x' | 'reddit' | 'manual';
export type CopyrightRisk = 'low' | 'medium' | 'high';
export type Niche = 'money-crypto' | 'ai-productivity';
export type SlideshowStatus = 'draft' | 'rendered' | 'approved';

export interface ViralFormat {
  id: string;
  sourceUrl: string;
  sourcePlatform: Platform;
  sourceCategory: string;
  views: number;
  likes: number;
  postedAt: string;
  formatName: string;
  hookType: string;
  psychologicalTriggers: string[];
  slideCount: number;
  structure: string[];
  portableTo: Niche[];
  copyrightRisk: CopyrightRisk;
}

export interface Slide {
  index: number;
  text: string;
  visualPrompt: string;
}

export interface GeneratedSlideshow {
  id: string;
  formatId: string;
  targetNiche: Niche;
  title: string;
  slides: Slide[];
  caption: string;
  status: SlideshowStatus;
}

export interface PreviewPayload {
  slideshowId: string;
  niche: Niche;
  title: string;
  slideCount: number;
  imagePaths: string[];
  caption: string;
  actions: ('approve' | 'regenerate' | 'edit' | 'skip')[];
}

export interface Store {
  formats: ViralFormat[];
  slideshows: GeneratedSlideshow[];
}
