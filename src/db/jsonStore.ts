import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { GeneratedSlideshow, Store, ViralFormat } from '../types.js';

const emptyStore = (): Store => ({ formats: [], slideshows: [] });

export class JsonStore {
  constructor(private readonly filePath: string) {}

  async read(): Promise<Store> {
    try {
      const raw = await readFile(this.filePath, 'utf8');
      return { ...emptyStore(), ...JSON.parse(raw) };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return emptyStore();
      throw error;
    }
  }

  async write(store: Store): Promise<void> {
    await mkdir(dirname(this.filePath), { recursive: true });
    await writeFile(this.filePath, `${JSON.stringify(store, null, 2)}\n`, 'utf8');
  }

  async saveFormats(formats: ViralFormat[]): Promise<Store> {
    const store = await this.read();
    const next = { ...store, formats };
    await this.write(next);
    return next;
  }

  async addSlideshow(slideshow: GeneratedSlideshow): Promise<Store> {
    const store = await this.read();
    const existing = store.slideshows.findIndex(s => s.id === slideshow.id);
    if (existing >= 0) store.slideshows[existing] = slideshow;
    else store.slideshows.push(slideshow);
    await this.write(store);
    return store;
  }

  async getSlideshowById(id: string): Promise<GeneratedSlideshow | undefined> {
    const store = await this.read();
    return store.slideshows.find(s => s.id === id);
  }

  async getLatestSlideshow(): Promise<GeneratedSlideshow | undefined> {
    const store = await this.read();
    return store.slideshows.at(-1);
  }
}
