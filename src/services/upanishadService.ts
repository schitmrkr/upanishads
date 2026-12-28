import type { Upanishad, VerseEntry } from '../models/Upanishad';

const modules = import.meta.glob('../data/upanishads/*.json', {
  eager: true,
  import: 'default',
});

const upanishads: Upanishad[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, module]) => module as Upanishad);

export const upanishadService = {
  getAll: (): Upanishad[] => upanishads,
  getById: (id: string): Upanishad | undefined => upanishads.find(u => u.id === id),
  getVerses: (upanishad: Upanishad): VerseEntry[] => {
    const flat = upanishad.sections.flatMap(section =>
      section.verses.map(verse => ({ verse, section }))
    );
    return flat.map((entry, index) => ({ ...entry, index, total: flat.length }));
  },
};
