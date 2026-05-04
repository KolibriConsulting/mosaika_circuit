import { v4 as uuidv4 } from 'uuid';
import type { Parcours } from '../types';

const KEY = 'mozaika_parcours';

export function getAllParcours(): Parcours[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getParcours(id: string): Parcours | undefined {
  return getAllParcours().find((p) => p.id === id);
}

export function saveParcours(parcours: Parcours[]): void {
  localStorage.setItem(KEY, JSON.stringify(parcours));
}

export function createParcours(data: Omit<Parcours, 'id' | 'createdAt' | 'updatedAt'>): Parcours {
  const now = new Date().toISOString();
  const p: Parcours = { ...data, id: uuidv4(), createdAt: now, updatedAt: now };
  const all = getAllParcours();
  all.push(p);
  saveParcours(all);
  return p;
}

export function updateParcours(id: string, data: Partial<Omit<Parcours, 'id' | 'createdAt'>>): Parcours | undefined {
  const all = getAllParcours();
  const idx = all.findIndex((p) => p.id === id);
  if (idx === -1) return undefined;
  all[idx] = { ...all[idx], ...data, id, updatedAt: new Date().toISOString() };
  saveParcours(all);
  return all[idx];
}

export function deleteParcours(id: string): void {
  saveParcours(getAllParcours().filter((p) => p.id !== id));
}

export function seedIfEmpty(parcours: Parcours): void {
  const all = getAllParcours();
  if (!all.find((p) => p.id === parcours.id)) {
    all.push(parcours);
    saveParcours(all);
  }
}
