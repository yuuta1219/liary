import { Lie } from "./types";

const STORAGE_KEY = "liary-lies";

export function getLies(): Lie[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveLies(lies: Lie[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lies));
}

export function addLie(lie: Lie): Lie[] {
  const lies = getLies();
  lies.unshift(lie);
  saveLies(lies);
  return lies;
}

export function updateLie(id: string, updates: Partial<Lie>): Lie[] {
  const lies = getLies().map((lie) =>
    lie.id === id ? { ...lie, ...updates } : lie
  );
  saveLies(lies);
  return lies;
}

export function deleteLie(id: string): Lie[] {
  const lies = getLies().filter((lie) => lie.id !== id);
  saveLies(lies);
  return lies;
}
