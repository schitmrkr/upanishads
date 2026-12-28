import { upanishadService } from '../services/upanishadService';
import type { Upanishad, VerseEntry } from '../models/Upanishad';

export function useUpanishadList(): Upanishad[] {
  return upanishadService.getAll();
}

export function useUpanishad(id: string): {
  upanishad: Upanishad | undefined;
  verses: VerseEntry[];
} {
  const upanishad = upanishadService.getById(id);
  return {
    upanishad,
    verses: upanishad ? upanishadService.getVerses(upanishad) : [],
  };
}
