import { useState, useEffect } from 'react';
import { upanishadService } from '../services/upanishadService';
import type { Upanishad } from '../models/Upanishad';

export function useUpanishadList() {
  const [list, setList] = useState<Upanishad[]>([]);
  useEffect(() => setList(upanishadService.getAll()), []);
  return list;
}

export function useUpanishad(id: string) {
  const [item, setItem] = useState<Upanishad | undefined>();
  useEffect(() => setItem(upanishadService.getById(id)), [id]);
  return item;
}