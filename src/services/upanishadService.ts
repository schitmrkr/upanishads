import { upanishads } from '../data/upanishads';
import type { Upanishad } from '../models/Upanishad';

export const upanishadService = {
  getAll: (): Upanishad[] => upanishads,
  getById: (id: string): Upanishad | undefined => upanishads.find(u => u.id === id),
};