"use client";

import { useState, useEffect, useCallback } from "react";
import { Lie, LieStatus } from "@/lib/types";
import * as storage from "@/lib/storage";

export function useLies() {
  const [lies, setLies] = useState<Lie[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLies(storage.getLies());
    setLoaded(true);
  }, []);

  const addLie = useCallback((lie: Omit<Lie, "id" | "createdAt">) => {
    const newLie: Lie = {
      ...lie,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const updated = storage.addLie(newLie);
    setLies(updated);
    return newLie;
  }, []);

  const updateStatus = useCallback((id: string, status: LieStatus) => {
    const updated = storage.updateLie(id, { status });
    setLies(updated);
  }, []);

  const updateLie = useCallback((id: string, updates: Partial<Lie>) => {
    const updated = storage.updateLie(id, updates);
    setLies(updated);
  }, []);

  const removeLie = useCallback((id: string) => {
    const updated = storage.deleteLie(id);
    setLies(updated);
  }, []);

  const uniqueTargets = Array.from(new Set(lies.flatMap((l) => l.targets)));
  const uniqueTags = Array.from(new Set(lies.flatMap((l) => l.tags)));

  return { lies, loaded, addLie, updateStatus, updateLie, removeLie, uniqueTargets, uniqueTags };
}
